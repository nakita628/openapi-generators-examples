import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccountSchema = v.pipe(
  v.pipe(
    v.object({
      email: v.pipe(v.string(), v.description("User's email address.")),
      first_name: v.pipe(v.string(), v.description("User's first name.")),
      last_name: v.pipe(v.string(), v.description("User's last name.")),
      options: v.optional(
        v.pipe(
          v.object({
            billing_auto_renew: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Toggle whether automatic billing renewal is on or off.'),
              ),
            ),
            meeting_connector_list: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
                ),
              ),
            ),
            pay_mode: v.pipe(
              v.optional(v.picklist(['master', 'sub']), 'master'),
              v.description(
                'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
              ),
            ),
            room_connector_list: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
                ),
              ),
            ),
            share_mc: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
              ),
            ),
            share_rc: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
              ),
            ),
          }),
          v.description('Account options object.'),
        ),
      ),
      password: v.pipe(v.string(), v.description("User's password.")),
      vanity_url: v.optional(v.pipe(v.string(), v.description('Account Vanity URL'))),
    }),
    v.description(
      "The account object represents an account on Zoom. The account owner is the user who created the account or had an account created for them. You can read more about the Zoom account structure <a href='https://medium.com/zoom-developer-blog/a-brief-look-at-zoom-account-structures-1d19c745bf8a' target='_blank'>here</a>.",
    ),
  ),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountListSchema = v.pipe(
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
              v.description('The total number of all the records available across pages.'),
            ),
          ),
        }),
        v.description('Pagination Object.'),
      ),
      v.pipe(
        v.partial(
          v.object({
            accounts: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    account_name: v.pipe(v.string(), v.description('Account name.')),
                    account_number: v.pipe(
                      v.string(),
                      v.description('Account Number of the account.'),
                    ),
                    account_type: v.pipe(v.string(), v.description('Account type.')),
                    created_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Account creation date and time.'),
                    ),
                    id: v.pipe(v.string(), v.description('Account ID.')),
                    owner_email: v.pipe(
                      v.string(),
                      v.description('Account owner email.'),
                      v.metadata({ examples: ['john.doe@zoom.us'] }),
                    ),
                    seats: v.pipe(v.pipe(v.number(), v.integer()), v.description('Account seats.')),
                    subscription_end_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Account subscription end date and time.'),
                    ),
                    subscription_start_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Account subscription start date and time.'),
                    ),
                  }),
                ),
              ),
              v.description('List of Account objects.'),
            ),
          }),
        ),
        v.description('Account object in the account list.'),
      ),
    ]),
    v.description('List of Accounts.'),
  ),
  v.metadata({ ref: 'AccountList' }),
)

export type AccountList = v.InferOutput<typeof AccountListSchema>

export const AccountListItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accounts: v.pipe(
          v.array(
            v.partial(
              v.object({
                account_name: v.pipe(v.string(), v.description('Account name.')),
                account_number: v.pipe(v.string(), v.description('Account Number of the account.')),
                account_type: v.pipe(v.string(), v.description('Account type.')),
                created_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Account creation date and time.'),
                ),
                id: v.pipe(v.string(), v.description('Account ID.')),
                owner_email: v.pipe(
                  v.string(),
                  v.description('Account owner email.'),
                  v.metadata({ examples: ['john.doe@zoom.us'] }),
                ),
                seats: v.pipe(v.pipe(v.number(), v.integer()), v.description('Account seats.')),
                subscription_end_time: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Account subscription end date and time.'),
                ),
                subscription_start_time: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Account subscription start date and time.'),
                ),
              }),
            ),
          ),
          v.description('List of Account objects.'),
        ),
      }),
    ),
    v.description('Account object in the account list.'),
  ),
  v.metadata({ ref: 'AccountListItem' }),
)

export type AccountListItem = v.InferOutput<typeof AccountListItemSchema>

export const AccountOptionsSchema = v.pipe(
  v.pipe(
    v.object({
      billing_auto_renew: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Toggle whether automatic billing renewal is on or off.'),
        ),
      ),
      meeting_connector_list: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
          ),
        ),
      ),
      pay_mode: v.pipe(
        v.optional(v.picklist(['master', 'sub']), 'master'),
        v.description(
          'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
        ),
      ),
      room_connector_list: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
          ),
        ),
      ),
      share_mc: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
        ),
      ),
      share_rc: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
        ),
      ),
    }),
    v.description('Account options object.'),
  ),
  v.metadata({ ref: 'AccountOptions' }),
)

export type AccountOptions = v.InferOutput<typeof AccountOptionsSchema>

export const AccountPlanSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hosts: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Account plan number of hosts.'),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
          ),
        ),
      }),
    ),
    v.description('Account plan object.'),
  ),
  v.metadata({ ref: 'AccountPlan' }),
)

export type AccountPlan = v.InferOutput<typeof AccountPlanSchema>

export const AccountPlanBaseRequiredSchema = v.pipe(
  v.pipe(
    v.object({
      hosts: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
        ),
      ),
    }),
    v.description('Account base plan object.'),
  ),
  v.metadata({ ref: 'AccountPlanBaseRequired' }),
)

export type AccountPlanBaseRequired = v.InferOutput<typeof AccountPlanBaseRequiredSchema>

export const AccountPlanRequiredSchema = v.pipe(
  v.pipe(
    v.object({
      hosts: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of hosts for this plan.'),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
        ),
      ),
    }),
    v.description('Account plan object.'),
  ),
  v.metadata({ ref: 'AccountPlanRequired' }),
)

export type AccountPlanRequired = v.InferOutput<typeof AccountPlanRequiredSchema>

export const AccountPlansSchema = v.pipe(
  v.pipe(
    v.object({
      plan_audio: v.optional(
        v.pipe(
          v.partial(
            v.object({
              callout_countries: v.pipe(
                v.string(),
                v.description(
                  'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                ),
              ),
              ddi_numbers: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Dedicated dial-In numbers.'),
              ),
              premium_countries: v.pipe(
                v.string(),
                v.description(
                  'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
                ),
              ),
              tollfree_countries: v.pipe(
                v.string(),
                v.description(
                  'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
                ),
              ),
              type: v.pipe(
                v.string(),
                v.description(
                  'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
                ),
              ),
            }),
          ),
          v.description(
            'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
          ),
        ),
      ),
      plan_base: v.pipe(
        v.object({
          hosts: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
            ),
          ),
          type: v.pipe(
            v.string(),
            v.description(
              'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
            ),
          ),
        }),
        v.description('Account base plan object.'),
      ),
      plan_large_meeting: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  hosts: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Account plan number of hosts.'),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description(
                      'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                    ),
                  ),
                }),
              ),
              v.description('Account plan object.'),
            ),
          ),
          v.description('Additional large meeting Plans.'),
        ),
      ),
      plan_phone: v.optional(
        v.pipe(
          v.partial(
            v.object({
              plan_base: v.pipe(
                v.partial(
                  v.object({
                    callout_countries: v.pipe(
                      v.string(),
                      v.description(
                        'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                      ),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description(
                        'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                      ),
                    ),
                  }),
                ),
                v.description('Additional phone base plans.'),
              ),
              plan_calling: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      hosts: v.pipe(v.number(), v.integer()),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Additional phone calling plans.'),
              ),
              plan_number: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      hosts: v.pipe(v.number(), v.integer()),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Additional phone number plans.'),
              ),
            }),
          ),
          v.description('Phone Plan Object'),
        ),
      ),
      plan_recording: v.optional(
        v.pipe(v.string(), v.description('Additional cloud recording plan.')),
      ),
      plan_room_connector: v.optional(
        v.pipe(
          v.partial(
            v.object({
              hosts: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Account plan number of hosts.'),
              ),
              type: v.pipe(
                v.string(),
                v.description(
                  'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                ),
              ),
            }),
          ),
          v.description('Account plan object.'),
        ),
      ),
      plan_webinar: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  hosts: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Account plan number of hosts.'),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description(
                      'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                    ),
                  ),
                }),
              ),
              v.description('Account plan object.'),
            ),
          ),
          v.description('Additional webinar plans.'),
        ),
      ),
      plan_zoom_rooms: v.optional(
        v.pipe(
          v.partial(
            v.object({
              hosts: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Account plan number of hosts.'),
              ),
              type: v.pipe(
                v.string(),
                v.description(
                  'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                ),
              ),
            }),
          ),
          v.description('Account plan object.'),
        ),
      ),
    }),
    v.description('Account Plans object.'),
  ),
  v.metadata({ ref: 'AccountPlans' }),
)

export type AccountPlans = v.InferOutput<typeof AccountPlansSchema>

export const AccountSettingsSchema = v.pipe(
  v.partial(
    v.object({
      email_notification: v.pipe(
        v.partial(
          v.object({
            alternative_host_reminder: v.pipe(
              v.boolean(),
              v.description('Notify when an alternative host is set or removed from a meeting.'),
            ),
            cancel_meeting_reminder: v.pipe(
              v.boolean(),
              v.description('Notify the host and participants when a meeting is cancelled.'),
            ),
            cloud_recording_avaliable_reminder: v.pipe(
              v.boolean(),
              v.description('Notify host when cloud recording is available.'),
            ),
            jbh_reminder: v.pipe(
              v.boolean(),
              v.description('Notify the host when participants join the meeting before them.'),
            ),
            low_host_count_reminder: v.pipe(
              v.boolean(),
              v.description('Notify user when host licenses are running low.'),
            ),
            schedule_for_reminder: v.pipe(
              v.boolean(),
              v.description(
                'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
              ),
            ),
          }),
        ),
        v.description('Account Settings: Notification.'),
      ),
      feature: v.pipe(
        v.partial(
          v.object({
            meeting_capacity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Set the maximum number of participants a host can have in a single meeting.',
              ),
            ),
          }),
        ),
        v.description('Account Settings: Feature.'),
      ),
      in_meeting: v.pipe(
        v.object({
          alert_guest_join: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Identify guest participants in a meeting or webinar.'),
            ),
          ),
          allow_live_streaming: v.optional(
            v.pipe(v.boolean(), v.description('Allow live streaming.')),
          ),
          allow_participants_to_rename: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
              ),
            ),
          ),
          allow_show_zoom_windows: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Show the Zoom desktop application when sharing screens. '),
            ),
          ),
          annotation: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Allow participants to use annotation tools to add information to shared screens.',
              ),
            ),
          ),
          anonymous_question_answer: v.optional(
            v.pipe(v.boolean(), v.description('Allow an anonymous Q&A in a webinar.')),
          ),
          attendee_on_hold: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
            ),
          ),
          auto_answer: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
              ),
            ),
          ),
          auto_saving_chat: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
              ),
            ),
          ),
          breakout_room: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Allow host to split meeting participants into separate, smaller rooms.',
              ),
            ),
          ),
          chat: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Allow meeting participants to send a message that is visible to all participants.',
              ),
            ),
          ),
          closed_caption: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
              ),
            ),
          ),
          co_host: v.optional(
            v.pipe(v.boolean(), v.description('Allow the host to add co-hosts.')),
          ),
          custom_data_center_regions: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
              ),
            ),
          ),
          custom_live_streaming_service: v.optional(
            v.pipe(v.boolean(), v.description('Custom live streaming.')),
          ),
          custom_service_instructions: v.optional(
            v.pipe(v.string(), v.description('Custom service instructions.')),
          ),
          data_center_regions: v.optional(
            v.pipe(
              v.union([
                v.literal('EU'),
                v.literal('HK'),
                v.literal('AU'),
                v.literal('IN'),
                v.literal('TY'),
                v.literal('CN'),
                v.literal('US'),
                v.literal('CA'),
              ]),
              v.description(
                'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
              ),
            ),
          ),
          dscp_audio: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(63)),
              v.description('DSCP audio.'),
            ),
          ),
          dscp_marking: v.optional(v.pipe(v.boolean(), v.description('DSCP marking.'))),
          dscp_video: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(63)),
              v.description('DSCP video.'),
            ),
          ),
          e2e_encryption: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
              ),
            ),
          ),
          entry_exit_chime: v.optional(
            v.pipe(
              v.picklist(['host', 'all', 'none']),
              v.description(
                'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
              ),
            ),
          ),
          far_end_camera_control: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Allow another user to take control of your camera during a meeting.'),
            ),
          ),
          feedback: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
              ),
            ),
          ),
          file_transfer: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
              ),
            ),
          ),
          group_hd: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
              ),
            ),
          ),
          meeting_reactions: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
              ),
            ),
          ),
          original_audio: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Allow users to select original sound in their client settings.'),
            ),
          ),
          p2p_connetion: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Peer to peer connection while only two people are in a meeting.'),
            ),
          ),
          p2p_ports: v.optional(
            v.pipe(v.boolean(), v.description('Peer to peer listening ports range.')),
          ),
          polling: v.optional(
            v.pipe(v.boolean(), v.description('Add "Polls" to the meeting controls.')),
          ),
          ports_range: v.pipe(
            v.optional(v.string(), ''),
            v.description(
              'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
            ),
          ),
          post_meeting_feedback: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Display a thumbs up or down survey at the end of each meeting.'),
            ),
          ),
          private_chat: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Allow a meeting participant to send a private message to another participant.',
              ),
            ),
          ),
          record_play_own_voice: v.optional(
            v.pipe(v.boolean(), v.description('Record and play their own voice.')),
          ),
          remote_control: v.optional(
            v.pipe(v.boolean(), v.description('Allow users to request remote control.')),
          ),
          request_permission_to_unmute: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
              ),
            ),
          ),
          screen_sharing: v.optional(v.pipe(v.boolean(), v.description('Allow screen sharing.'))),
          sending_default_email_invites: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Only show the default email when sending email invites.'),
            ),
          ),
          show_a_join_from_your_browser_link: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
              ),
            ),
          ),
          show_meeting_control_toolbar: v.optional(
            v.pipe(v.boolean(), v.description('Always show the meeting control toolbar.')),
          ),
          stereo_audio: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Allow users to select stereo audio in their client settings.'),
            ),
          ),
          use_html_format_email: v.optional(
            v.pipe(v.boolean(), v.description('Use HTML formatted email for the Outlook plugin.')),
          ),
          virtual_background: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
              ),
            ),
          ),
          virtual_background_settings: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  allow_upload_custom: v.pipe(
                    v.boolean(),
                    v.description('Allow users to upload custom backgrounds.'),
                  ),
                  allow_videos: v.pipe(
                    v.boolean(),
                    v.description('Allow use of videos for virtual backgrounds.'),
                  ),
                  enable: v.pipe(v.boolean(), v.description('Enable virtual background.')),
                  files: v.array(
                    v.partial(
                      v.object({
                        id: v.pipe(v.string(), v.description('Unique identifier of the file.')),
                        is_default: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether or not this file is the default virtual background file.',
                          ),
                        ),
                        name: v.pipe(v.string(), v.description('File name.')),
                        size: v.pipe(v.string(), v.description('File size.')),
                        type: v.pipe(v.string(), v.description('File type.')),
                      }),
                    ),
                  ),
                }),
              ),
              v.description('Settings to manage virtual background.'),
            ),
          ),
          watermark: v.optional(
            v.pipe(v.boolean(), v.description('Add a watermark when viewing a shared screen.')),
          ),
          webinar_question_answer: v.optional(
            v.pipe(v.boolean(), v.description('Allow a Q&A in a webinar.')),
          ),
          whiteboard: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Allow participants to share a whiteboard that includes annotation tools.',
              ),
            ),
          ),
          who_can_share_screen: v.optional(
            v.pipe(
              v.picklist(['host', 'all']),
              v.description(
                'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              ),
            ),
          ),
          who_can_share_screen_when_someone_is_sharing: v.optional(
            v.pipe(
              v.picklist(['host', 'all']),
              v.description(
                'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              ),
            ),
          ),
          workplace_by_facebook: v.optional(
            v.pipe(v.boolean(), v.description('Workplace by facebook.')),
          ),
        }),
        v.description('Account Settings: In Meeting.'),
      ),
      integration: v.pipe(
        v.partial(
          v.object({
            box: v.pipe(
              v.boolean(),
              v.description(
                'Enable users who join a meeting from their mobile device to share content from their Box account.',
              ),
            ),
            dropbox: v.pipe(
              v.boolean(),
              v.description(
                'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
              ),
            ),
            google_calendar: v.pipe(
              v.boolean(),
              v.description('Enable meetings to be scheduled using Google Calendar.'),
            ),
            google_drive: v.pipe(
              v.boolean(),
              v.description(
                'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
              ),
            ),
            kubi: v.pipe(
              v.boolean(),
              v.description(
                'Enable users to control a connected Kubi device from within a Zoom meeting.',
              ),
            ),
            microsoft_one_drive: v.pipe(
              v.boolean(),
              v.description(
                'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
              ),
            ),
          }),
        ),
        v.description('Account Settings: Integration.'),
      ),
      profile: v.partial(
        v.object({
          recording_storage_location: v.partial(
            v.object({
              allowed_values: v.pipe(
                v.array(v.string()),
                v.description(
                  'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                ),
              ),
              value: v.pipe(v.string(), v.description('Abbreviated country code.')),
            }),
          ),
        }),
      ),
      recording: v.pipe(
        v.partial(
          v.object({
            account_user_access_recording: v.pipe(
              v.boolean(),
              v.description(
                'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
              ),
            ),
            allow_recovery_deleted_cloud_recordings: v.pipe(
              v.boolean(),
              v.description(
                'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
              ),
            ),
            archive: v.pipe(
              v.partial(
                v.object({
                  enable: v.pipe(v.boolean(), v.description('Enable the archiving feature.')),
                  settings: v.partial(
                    v.object({
                      audio_file: v.pipe(
                        v.boolean(),
                        v.description('Include in-meeting and/or in-webinar audio in the archive.'),
                      ),
                      cc_transcript_file: v.pipe(
                        v.boolean(),
                        v.description('Include closed caption or transcript in the archive.'),
                      ),
                      chat_file: v.pipe(
                        v.boolean(),
                        v.description('Include in-meeting chat in the archive.'),
                      ),
                      chat_with_sender_email: v.pipe(
                        v.boolean(),
                        v.description('Include user email in in-meeting chat file.'),
                      ),
                      video_file: v.pipe(
                        v.boolean(),
                        v.description('Include in-meeting and/or in-webinar video in the archive.'),
                      ),
                    }),
                  ),
                  type: v.pipe(
                    v.union([v.literal(1), v.literal(2), v.literal(3)]),
                    v.description(
                      'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                    ),
                  ),
                }),
              ),
              v.description(
                '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
              ),
            ),
            auto_delete_cmr: v.pipe(
              v.boolean(),
              v.description(
                'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
              ),
            ),
            auto_delete_cmr_days: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
              ),
            ),
            auto_recording: v.pipe(
              v.picklist(['local', 'cloud', 'none']),
              v.description(
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              ),
            ),
            cloud_recording: v.pipe(
              v.boolean(),
              v.description('Allow hosts to record and save the meeting in the cloud.'),
            ),
            cloud_recording_download: v.pipe(
              v.boolean(),
              v.description('Cloud recording downloads.'),
            ),
            cloud_recording_download_host: v.pipe(
              v.boolean(),
              v.description('Only the host can download cloud recordings.'),
            ),
            host_delete_cloud_recording: v.pipe(
              v.boolean(),
              v.description(
                'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
              ),
            ),
            ip_address_access_control: v.pipe(
              v.partial(
                v.object({
                  enable: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                    ),
                  ),
                  ip_addresses_or_ranges: v.pipe(
                    v.string(),
                    v.description(
                      'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                    ),
                  ),
                }),
              ),
              v.description(
                'Setting to allow cloud recording access only from specific IP address ranges.\n',
              ),
            ),
            local_recording: v.pipe(
              v.boolean(),
              v.description(
                'Allow hosts and participants to record the meeting using a local file.',
              ),
            ),
            prevent_host_access_recording: v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
              ),
            ),
            record_audio_file: v.pipe(v.boolean(), v.description('Record an audio only file.')),
            record_gallery_view: v.pipe(
              v.boolean(),
              v.description('Record the gallery view with a shared screen.'),
            ),
            record_speaker_view: v.pipe(
              v.boolean(),
              v.description('Record the active speaker with a shared screen.'),
            ),
            recording_audio_transcript: v.pipe(
              v.boolean(),
              v.description(
                'Automatically transcribe the audio of the meeting or webinar to the cloud.',
              ),
            ),
            recording_disclaimer: v.pipe(
              v.boolean(),
              v.description('Show a disclaimer to participants before a recording starts\n'),
            ),
            recording_password_requirement: v.pipe(
              v.partial(
                v.object({
                  have_letter: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
                    ),
                  ),
                  have_number: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not password must contain at least one number(1, 2, 3..).',
                    ),
                  ),
                  have_special_character: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not password must contain at least one special character(!, @, #..).',
                    ),
                  ),
                  length: v.pipe(
                    v.pipe(v.number(), v.integer(), v.maxValue(10)),
                    v.description('Minimum required length for the password.'),
                  ),
                  only_allow_numeric: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not password must contain only numeric characters.',
                    ),
                  ),
                }),
              ),
              v.description(
                'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
              ),
            ),
            required_password_for_existing_cloud_recordings: v.pipe(
              v.boolean(),
              v.description('Require a passcode to access existing cloud recordings.'),
            ),
            save_chat_text: v.pipe(
              v.boolean(),
              v.description('Save the chat text from the meeting.'),
            ),
            show_timestamp: v.pipe(v.boolean(), v.description('Add a timestamp to the recording.')),
          }),
        ),
        v.description('Account Settings: Recording.'),
      ),
      schedule_meeting: v.pipe(
        v.object({
          audio_type: v.pipe(
            v.optional(v.picklist(['both', 'telephony', 'voip', 'thirdParty']), 'both'),
            v.description(
              'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
            ),
          ),
          enforce_login: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Only Zoom users who are signed in can join meetings.'),
            ),
          ),
          enforce_login_domains: v.optional(
            v.pipe(
              v.string(),
              v.description('Only signed in users with a specified domain can join the meeting. '),
            ),
          ),
          enforce_login_with_domains: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Only signed in users with a specific domain can join meetings.'),
            ),
          ),
          force_pmi_jbh_password: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Require a password for Personal Meetings if attendees can join before host.',
              ),
            ),
          ),
          host_video: v.optional(
            v.pipe(v.boolean(), v.description('Start meetings with the host video on.')),
          ),
          join_before_host: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Allow participants to join the meeting before the host arrives.'),
            ),
          ),
          meeting_password_requirement: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  consecutive_characters_length: v.union([
                    v.literal(0),
                    v.literal(4),
                    v.literal(5),
                    v.literal(6),
                    v.literal(7),
                    v.literal(8),
                  ]),
                  have_letter: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
                    ),
                  ),
                  have_number: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
                    ),
                  ),
                  have_special_character: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the password must have at least 1 special character (!,@,#...).',
                    ),
                  ),
                  have_upper_and_lower_characters: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the password must include both uppercase and lowercase characters.',
                    ),
                  ),
                  length: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The minimum length that the meeting/webinar password needs to have.',
                    ),
                  ),
                  only_allow_numeric: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the password must only contain numbers and no other characters.',
                    ),
                  ),
                  weak_enhance_detection: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, users will be informed if the provided password is weak.',
                    ),
                  ),
                }),
              ),
              v.description(
                'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
              ),
            ),
          ),
          not_store_meeting_topic: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Always display "Zoom Meeting" as the meeting topic.'),
            ),
          ),
          participant_video: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Start meetings with the participant video on. Participants can change this setting during the meeting.',
              ),
            ),
          ),
          personal_meeting: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
              ),
            ),
          ),
          require_password_for_instant_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              ),
            ),
          ),
          require_password_for_pmi_meetings: v.optional(
            v.pipe(
              v.picklist(['jbh_only', 'all', 'none']),
              v.description(
                'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              ),
            ),
          ),
          require_password_for_scheduled_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Require a password for meetings which have already been scheduled\n'),
            ),
          ),
          require_password_for_scheduling_new_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
              ),
            ),
          ),
          use_pmi_for_instant_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Use Personal Meeting ID (PMI) when starting an instant meeting\n'),
            ),
          ),
          use_pmi_for_scheduled_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Use Personal Meeting ID (PMI) when scheduling a meeting\n'),
            ),
          ),
        }),
        v.description('Account Settings: Schedule Meeting.'),
      ),
      security: v.pipe(
        v.partial(
          v.object({
            admin_change_name_pic: v.pipe(
              v.boolean(),
              v.description(
                "Only account administrators can change a user's username and picture.",
              ),
            ),
            hide_billing_info: v.pipe(v.boolean(), v.description('Hide billing information.')),
            import_photos_from_devices: v.pipe(
              v.boolean(),
              v.description('Allow users to import photos from a photo library on a  device.'),
            ),
            password_requirement: v.pipe(
              v.partial(
                v.object({
                  consecutive_characters_length: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                    ),
                  ),
                  have_special_character: v.pipe(
                    v.boolean(),
                    v.description(
                      'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                    ),
                  ),
                  minimum_password_length: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(8), v.maxValue(14)),
                    v.description(
                      'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                    ),
                  ),
                  weak_enhance_detection: v.pipe(
                    v.boolean(),
                    v.description(
                      'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                    ),
                  ),
                }),
              ),
              v.description(
                "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
              ),
            ),
            sign_again_period_for_inactivity_on_client: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
              ),
            ),
            sign_again_period_for_inactivity_on_web: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
              ),
            ),
            sign_in_with_two_factor_auth: v.pipe(
              v.picklist(['all', 'group', 'role', 'none']),
              v.description(
                'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
              ),
            ),
            sign_in_with_two_factor_auth_groups: v.pipe(
              v.array(v.string()),
              v.description(
                'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
              ),
            ),
            sign_in_with_two_factor_auth_roles: v.pipe(
              v.array(v.string()),
              v.description(
                'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
              ),
            ),
          }),
        ),
        v.description(
          '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
        ),
      ),
      telephony: v.pipe(
        v.partial(
          v.object({
            audio_conference_info: v.pipe(
              v.string(),
              v.description('Third party audio conference info.'),
            ),
            telephony_regions: v.pipe(
              v.partial(
                v.object({
                  allowed_values: v.pipe(
                    v.array(v.string()),
                    v.description('Telephony region options provided by Zoom to select from.'),
                  ),
                  selection_values: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                    ),
                  ),
                }),
              ),
              v.description(
                'Indicates where most of the participants call into or call from duriing a meeting.',
              ),
            ),
            third_party_audio: v.pipe(
              v.boolean(),
              v.description(
                'Users can join the meeting using the existing third party audio configuration.',
              ),
            ),
          }),
        ),
        v.description('Account Settings: Telephony.'),
      ),
      tsp: v.pipe(
        v.partial(
          v.object({
            call_out: v.pipe(v.boolean(), v.description('Call Out')),
            call_out_countries: v.pipe(
              v.array(v.any()),
              v.description('Call Out Countries/Regions'),
            ),
            display_toll_free_numbers: v.pipe(
              v.boolean(),
              v.description('Display toll-free numbers'),
            ),
            show_international_numbers_link: v.pipe(
              v.boolean(),
              v.description('Show international numbers link on the invitation email'),
            ),
          }),
        ),
        v.description('Account Settings: TSP.'),
      ),
      zoom_rooms: v.pipe(
        v.partial(
          v.object({
            auto_start_stop_scheduled_meetings: v.pipe(
              v.boolean(),
              v.description('Automatic start and stop for scheduled meetings.'),
            ),
            cmr_for_instant_meeting: v.pipe(
              v.boolean(),
              v.description('Cloud recording for instant meetings.'),
            ),
            force_private_meeting: v.pipe(
              v.boolean(),
              v.description('Shift all meetings to private.'),
            ),
            hide_host_information: v.pipe(
              v.boolean(),
              v.description('Hide host and meeting ID from private meetings.'),
            ),
            list_meetings_with_calendar: v.pipe(
              v.boolean(),
              v.description('Display meeting list with calendar integration.'),
            ),
            start_airplay_manually: v.pipe(
              v.boolean(),
              v.description('Start AirPlay service manually.'),
            ),
            ultrasonic: v.pipe(
              v.boolean(),
              v.description('Automatic direct sharing using an ultrasonic proximity signal.'),
            ),
            upcoming_meeting_alert: v.pipe(v.boolean(), v.description('Upcoming meeting alert.')),
            weekly_system_restart: v.pipe(v.boolean(), v.description('Weekly system restart.')),
            zr_post_meeting_feedback: v.pipe(
              v.boolean(),
              v.description('Zoom Room post meeting feedback.'),
            ),
          }),
        ),
        v.description('Account Settings: Zoom Rooms.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AccountSettings' }),
)

export type AccountSettings = v.InferOutput<typeof AccountSettingsSchema>

export const AccountSettingsAuthenticationSchema = v.pipe(
  v.union([
    v.partial(
      v.object({
        authentication_options: v.pipe(
          v.array(
            v.partial(
              v.object({
                default_option: v.pipe(v.boolean(), v.description('Authentication default option')),
                domains: v.pipe(v.string(), v.description('Authentication domians')),
                id: v.pipe(v.string(), v.description('Authentication id')),
                name: v.pipe(v.string(), v.description('Authentication name')),
                type: v.pipe(
                  v.picklist([
                    'enforce_login',
                    'enforce_login_with_same_account',
                    'enforce_login_with_domains',
                  ]),
                  v.description(
                    ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                  ),
                ),
                visible: v.pipe(v.boolean(), v.description('Authentication visible')),
              }),
            ),
          ),
          v.description('Meeting Authentication Options'),
        ),
        meeting_authentication: v.pipe(
          v.boolean(),
          v.description('Only authenticated users can join meetings'),
        ),
      }),
    ),
    v.partial(
      v.object({
        authentication_options: v.array(
          v.partial(
            v.object({
              default_option: v.pipe(v.boolean(), v.description('Authentication default option')),
              domains: v.pipe(v.string(), v.description('Authentication domians')),
              id: v.pipe(v.string(), v.description('Authentication id')),
              name: v.pipe(v.string(), v.description('Authentication name')),
              type: v.pipe(
                v.picklist(['internally', 'enforce_login', 'enforce_login_with_domains']),
                v.description('Authentication type'),
              ),
              visible: v.pipe(v.boolean(), v.description('Authentication visible')),
            }),
          ),
        ),
        recording_authentication: v.pipe(
          v.boolean(),
          v.description('Only authenticated users can view cloud recordings'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'AccountSettingsAuthentication' }),
)

export type AccountSettingsAuthentication = v.InferOutput<
  typeof AccountSettingsAuthenticationSchema
>

export const AccountSettingsAuthenticationUpdateSchema = v.pipe(
  v.union([
    v.pipe(
      v.partial(
        v.object({
          authentication_option: v.pipe(
            v.partial(
              v.object({
                action: v.pipe(
                  v.picklist(['update', 'delete', 'add']),
                  v.description(
                    'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                  ),
                ),
                default_option: v.pipe(
                  v.boolean(),
                  v.description(
                    'Specify whether you would like to set this authentication option as the default option or not.',
                  ),
                ),
                domains: v.pipe(
                  v.string(),
                  v.description(
                    'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to join your meetings or webinars. ',
                  ),
                ),
                id: v.pipe(
                  v.string(),
                  v.description(
                    ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\n Use this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Unique name for the authentication option.'),
                ),
                type: v.pipe(
                  v.picklist([
                    'enforce_login',
                    'enforce_login_with_same_account',
                    'enforce_login_with_domains',
                  ]),
                  v.description(
                    ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                  ),
                ),
              }),
            ),
            v.description('Meeting Authentication Options'),
          ),
          meeting_authentication: v.pipe(
            v.boolean(),
            v.description(
              'If set to "true", only authenticated users can join meetings. The method for authentication can be defined in the "authentication_option". ',
            ),
          ),
        }),
      ),
      v.description(
        'Set/ update [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars).<br><br> The authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
      ),
    ),
    v.pipe(
      v.partial(
        v.object({
          authentication_option: v.pipe(
            v.partial(
              v.object({
                action: v.pipe(
                  v.picklist(['update', 'delete', 'add']),
                  v.description(
                    'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                  ),
                ),
                default_option: v.pipe(
                  v.boolean(),
                  v.description(
                    'Specify whether you would like to set this authentication option as the default option or not.',
                  ),
                ),
                domains: v.pipe(
                  v.string(),
                  v.description(
                    'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to view the recordings. ',
                  ),
                ),
                id: v.pipe(
                  v.string(),
                  v.description(
                    ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\nUse this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Unique name for the authentication option.'),
                ),
                type: v.pipe(
                  v.picklist(['internally', 'enforce_login', 'enforce_login_with_domains']),
                  v.description(
                    'Specify one authentication type that is to be associated with this authentication configuration:<br>\n* `internally`: This option allows you specify a rule that only signed in users within your account can view the recording.<br>\n * `enforce_login`: This option allows any users to view the recording, as long as they are signed into their Zoom account.<br>\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can view the recording. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.\n\n',
                  ),
                ),
              }),
            ),
            v.description('Specify the authentication options for this account.'),
          ),
          recording_authentication: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only authenticated users can view the cloud recordings.<br><br>\nThe authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
            ),
          ),
        }),
      ),
      v.description(
        'Set/Update [authentication profile for Cloud Recordings](https://support.zoom.us/hc/en-us/articles/360037756671-Authentication-Profiles-for-Cloud-Recordings).',
      ),
    ),
  ]),
  v.metadata({ ref: 'AccountSettingsAuthenticationUpdate' }),
)

export type AccountSettingsAuthenticationUpdate = v.InferOutput<
  typeof AccountSettingsAuthenticationUpdateSchema
>

export const AccountSettingsEmailNotificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alternative_host_reminder: v.pipe(
          v.boolean(),
          v.description('Notify when an alternative host is set or removed from a meeting.'),
        ),
        cancel_meeting_reminder: v.pipe(
          v.boolean(),
          v.description('Notify the host and participants when a meeting is cancelled.'),
        ),
        cloud_recording_avaliable_reminder: v.pipe(
          v.boolean(),
          v.description('Notify host when cloud recording is available.'),
        ),
        jbh_reminder: v.pipe(
          v.boolean(),
          v.description('Notify the host when participants join the meeting before them.'),
        ),
        low_host_count_reminder: v.pipe(
          v.boolean(),
          v.description('Notify user when host licenses are running low.'),
        ),
        schedule_for_reminder: v.pipe(
          v.boolean(),
          v.description(
            'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
          ),
        ),
      }),
    ),
    v.description('Account Settings: Notification.'),
  ),
  v.metadata({ ref: 'AccountSettingsEmailNotification' }),
)

export type AccountSettingsEmailNotification = v.InferOutput<
  typeof AccountSettingsEmailNotificationSchema
>

export const AccountSettingsFeatureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        meeting_capacity: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Set the maximum number of participants a host can have in a single meeting.',
          ),
        ),
      }),
    ),
    v.description('Account Settings: Feature.'),
  ),
  v.metadata({ ref: 'AccountSettingsFeature' }),
)

export type AccountSettingsFeature = v.InferOutput<typeof AccountSettingsFeatureSchema>

export const AccountSettingsInMeetingSchema = v.pipe(
  v.pipe(
    v.object({
      alert_guest_join: v.optional(
        v.pipe(v.boolean(), v.description('Identify guest participants in a meeting or webinar.')),
      ),
      allow_live_streaming: v.optional(v.pipe(v.boolean(), v.description('Allow live streaming.'))),
      allow_participants_to_rename: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
          ),
        ),
      ),
      allow_show_zoom_windows: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Show the Zoom desktop application when sharing screens. '),
        ),
      ),
      annotation: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Allow participants to use annotation tools to add information to shared screens.',
          ),
        ),
      ),
      anonymous_question_answer: v.optional(
        v.pipe(v.boolean(), v.description('Allow an anonymous Q&A in a webinar.')),
      ),
      attendee_on_hold: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
        ),
      ),
      auto_answer: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
          ),
        ),
      ),
      auto_saving_chat: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
          ),
        ),
      ),
      breakout_room: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Allow host to split meeting participants into separate, smaller rooms.'),
        ),
      ),
      chat: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Allow meeting participants to send a message that is visible to all participants.',
          ),
        ),
      ),
      closed_caption: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
          ),
        ),
      ),
      co_host: v.optional(v.pipe(v.boolean(), v.description('Allow the host to add co-hosts.'))),
      custom_data_center_regions: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
          ),
        ),
      ),
      custom_live_streaming_service: v.optional(
        v.pipe(v.boolean(), v.description('Custom live streaming.')),
      ),
      custom_service_instructions: v.optional(
        v.pipe(v.string(), v.description('Custom service instructions.')),
      ),
      data_center_regions: v.optional(
        v.pipe(
          v.union([
            v.literal('EU'),
            v.literal('HK'),
            v.literal('AU'),
            v.literal('IN'),
            v.literal('TY'),
            v.literal('CN'),
            v.literal('US'),
            v.literal('CA'),
          ]),
          v.description(
            'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
          ),
        ),
      ),
      dscp_audio: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(63)),
          v.description('DSCP audio.'),
        ),
      ),
      dscp_marking: v.optional(v.pipe(v.boolean(), v.description('DSCP marking.'))),
      dscp_video: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(63)),
          v.description('DSCP video.'),
        ),
      ),
      e2e_encryption: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
          ),
        ),
      ),
      entry_exit_chime: v.optional(
        v.pipe(
          v.picklist(['host', 'all', 'none']),
          v.description(
            'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
          ),
        ),
      ),
      far_end_camera_control: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Allow another user to take control of your camera during a meeting.'),
        ),
      ),
      feedback: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
          ),
        ),
      ),
      file_transfer: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
          ),
        ),
      ),
      group_hd: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
          ),
        ),
      ),
      meeting_reactions: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
          ),
        ),
      ),
      original_audio: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Allow users to select original sound in their client settings.'),
        ),
      ),
      p2p_connetion: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Peer to peer connection while only two people are in a meeting.'),
        ),
      ),
      p2p_ports: v.optional(
        v.pipe(v.boolean(), v.description('Peer to peer listening ports range.')),
      ),
      polling: v.optional(
        v.pipe(v.boolean(), v.description('Add "Polls" to the meeting controls.')),
      ),
      ports_range: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
        ),
      ),
      post_meeting_feedback: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Display a thumbs up or down survey at the end of each meeting.'),
        ),
      ),
      private_chat: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Allow a meeting participant to send a private message to another participant.',
          ),
        ),
      ),
      record_play_own_voice: v.optional(
        v.pipe(v.boolean(), v.description('Record and play their own voice.')),
      ),
      remote_control: v.optional(
        v.pipe(v.boolean(), v.description('Allow users to request remote control.')),
      ),
      request_permission_to_unmute: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
          ),
        ),
      ),
      screen_sharing: v.optional(v.pipe(v.boolean(), v.description('Allow screen sharing.'))),
      sending_default_email_invites: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Only show the default email when sending email invites.'),
        ),
      ),
      show_a_join_from_your_browser_link: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
          ),
        ),
      ),
      show_meeting_control_toolbar: v.optional(
        v.pipe(v.boolean(), v.description('Always show the meeting control toolbar.')),
      ),
      stereo_audio: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Allow users to select stereo audio in their client settings.'),
        ),
      ),
      use_html_format_email: v.optional(
        v.pipe(v.boolean(), v.description('Use HTML formatted email for the Outlook plugin.')),
      ),
      virtual_background: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
          ),
        ),
      ),
      virtual_background_settings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              allow_upload_custom: v.pipe(
                v.boolean(),
                v.description('Allow users to upload custom backgrounds.'),
              ),
              allow_videos: v.pipe(
                v.boolean(),
                v.description('Allow use of videos for virtual backgrounds.'),
              ),
              enable: v.pipe(v.boolean(), v.description('Enable virtual background.')),
              files: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('Unique identifier of the file.')),
                    is_default: v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicates whether or not this file is the default virtual background file.',
                      ),
                    ),
                    name: v.pipe(v.string(), v.description('File name.')),
                    size: v.pipe(v.string(), v.description('File size.')),
                    type: v.pipe(v.string(), v.description('File type.')),
                  }),
                ),
              ),
            }),
          ),
          v.description('Settings to manage virtual background.'),
        ),
      ),
      watermark: v.optional(
        v.pipe(v.boolean(), v.description('Add a watermark when viewing a shared screen.')),
      ),
      webinar_question_answer: v.optional(
        v.pipe(v.boolean(), v.description('Allow a Q&A in a webinar.')),
      ),
      whiteboard: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Allow participants to share a whiteboard that includes annotation tools.'),
        ),
      ),
      who_can_share_screen: v.optional(
        v.pipe(
          v.picklist(['host', 'all']),
          v.description(
            'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
          ),
        ),
      ),
      who_can_share_screen_when_someone_is_sharing: v.optional(
        v.pipe(
          v.picklist(['host', 'all']),
          v.description(
            'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
          ),
        ),
      ),
      workplace_by_facebook: v.optional(
        v.pipe(v.boolean(), v.description('Workplace by facebook.')),
      ),
    }),
    v.description('Account Settings: In Meeting.'),
  ),
  v.metadata({ ref: 'AccountSettingsInMeeting' }),
)

export type AccountSettingsInMeeting = v.InferOutput<typeof AccountSettingsInMeetingSchema>

export const AccountSettingsIntegrationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        box: v.pipe(
          v.boolean(),
          v.description(
            'Enable users who join a meeting from their mobile device to share content from their Box account.',
          ),
        ),
        dropbox: v.pipe(
          v.boolean(),
          v.description(
            'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
          ),
        ),
        google_calendar: v.pipe(
          v.boolean(),
          v.description('Enable meetings to be scheduled using Google Calendar.'),
        ),
        google_drive: v.pipe(
          v.boolean(),
          v.description(
            'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
          ),
        ),
        kubi: v.pipe(
          v.boolean(),
          v.description(
            'Enable users to control a connected Kubi device from within a Zoom meeting.',
          ),
        ),
        microsoft_one_drive: v.pipe(
          v.boolean(),
          v.description(
            'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
          ),
        ),
      }),
    ),
    v.description('Account Settings: Integration.'),
  ),
  v.metadata({ ref: 'AccountSettingsIntegration' }),
)

export type AccountSettingsIntegration = v.InferOutput<typeof AccountSettingsIntegrationSchema>

export const AccountSettingsRecordingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        account_user_access_recording: v.pipe(
          v.boolean(),
          v.description(
            'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
          ),
        ),
        allow_recovery_deleted_cloud_recordings: v.pipe(
          v.boolean(),
          v.description(
            'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
          ),
        ),
        archive: v.pipe(
          v.partial(
            v.object({
              enable: v.pipe(v.boolean(), v.description('Enable the archiving feature.')),
              settings: v.partial(
                v.object({
                  audio_file: v.pipe(
                    v.boolean(),
                    v.description('Include in-meeting and/or in-webinar audio in the archive.'),
                  ),
                  cc_transcript_file: v.pipe(
                    v.boolean(),
                    v.description('Include closed caption or transcript in the archive.'),
                  ),
                  chat_file: v.pipe(
                    v.boolean(),
                    v.description('Include in-meeting chat in the archive.'),
                  ),
                  chat_with_sender_email: v.pipe(
                    v.boolean(),
                    v.description('Include user email in in-meeting chat file.'),
                  ),
                  video_file: v.pipe(
                    v.boolean(),
                    v.description('Include in-meeting and/or in-webinar video in the archive.'),
                  ),
                }),
              ),
              type: v.pipe(
                v.union([v.literal(1), v.literal(2), v.literal(3)]),
                v.description(
                  'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                ),
              ),
            }),
          ),
          v.description(
            '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
          ),
        ),
        auto_delete_cmr: v.pipe(
          v.boolean(),
          v.description(
            'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
          ),
        ),
        auto_delete_cmr_days: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
          ),
        ),
        auto_recording: v.pipe(
          v.picklist(['local', 'cloud', 'none']),
          v.description(
            'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
          ),
        ),
        cloud_recording: v.pipe(
          v.boolean(),
          v.description('Allow hosts to record and save the meeting in the cloud.'),
        ),
        cloud_recording_download: v.pipe(v.boolean(), v.description('Cloud recording downloads.')),
        cloud_recording_download_host: v.pipe(
          v.boolean(),
          v.description('Only the host can download cloud recordings.'),
        ),
        host_delete_cloud_recording: v.pipe(
          v.boolean(),
          v.description(
            'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
          ),
        ),
        ip_address_access_control: v.pipe(
          v.partial(
            v.object({
              enable: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                ),
              ),
              ip_addresses_or_ranges: v.pipe(
                v.string(),
                v.description(
                  'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                ),
              ),
            }),
          ),
          v.description(
            'Setting to allow cloud recording access only from specific IP address ranges.\n',
          ),
        ),
        local_recording: v.pipe(
          v.boolean(),
          v.description('Allow hosts and participants to record the meeting using a local file.'),
        ),
        prevent_host_access_recording: v.pipe(
          v.boolean(),
          v.description(
            'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
          ),
        ),
        record_audio_file: v.pipe(v.boolean(), v.description('Record an audio only file.')),
        record_gallery_view: v.pipe(
          v.boolean(),
          v.description('Record the gallery view with a shared screen.'),
        ),
        record_speaker_view: v.pipe(
          v.boolean(),
          v.description('Record the active speaker with a shared screen.'),
        ),
        recording_audio_transcript: v.pipe(
          v.boolean(),
          v.description(
            'Automatically transcribe the audio of the meeting or webinar to the cloud.',
          ),
        ),
        recording_disclaimer: v.pipe(
          v.boolean(),
          v.description('Show a disclaimer to participants before a recording starts\n'),
        ),
        recording_password_requirement: v.pipe(
          v.partial(
            v.object({
              have_letter: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
                ),
              ),
              have_number: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether or not password must contain at least one number(1, 2, 3..).',
                ),
              ),
              have_special_character: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether or not password must contain at least one special character(!, @, #..).',
                ),
              ),
              length: v.pipe(
                v.pipe(v.number(), v.integer(), v.maxValue(10)),
                v.description('Minimum required length for the password.'),
              ),
              only_allow_numeric: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether or not password must contain only numeric characters.',
                ),
              ),
            }),
          ),
          v.description(
            'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
          ),
        ),
        required_password_for_existing_cloud_recordings: v.pipe(
          v.boolean(),
          v.description('Require a passcode to access existing cloud recordings.'),
        ),
        save_chat_text: v.pipe(v.boolean(), v.description('Save the chat text from the meeting.')),
        show_timestamp: v.pipe(v.boolean(), v.description('Add a timestamp to the recording.')),
      }),
    ),
    v.description('Account Settings: Recording.'),
  ),
  v.metadata({ ref: 'AccountSettingsRecording' }),
)

export type AccountSettingsRecording = v.InferOutput<typeof AccountSettingsRecordingSchema>

export const AccountSettingsRecordingAuthenticationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        authentication_option: v.partial(
          v.object({
            action: v.picklist(['update', 'add', 'delete']),
            default_option: v.boolean(),
            domains: v.string(),
            id: v.string(),
            name: v.string(),
            type: v.picklist(['internally', 'enforce_login', 'enforce_login_with_domains']),
          }),
        ),
        recording_authentication: v.boolean(),
      }),
    ),
    v.description(
      'Only authenticated users can view cloud recordings\nThe viewers need to authenticate prior to viewing the cloud recordings, hosts can choose one of the authentication methods when sharing a cloud recording.',
    ),
  ),
  v.metadata({ ref: 'AccountSettingsRecordingAuthenticationUpdate' }),
)

export type AccountSettingsRecordingAuthenticationUpdate = v.InferOutput<
  typeof AccountSettingsRecordingAuthenticationUpdateSchema
>

export const AccountSettingsScheduleMeetingSchema = v.pipe(
  v.pipe(
    v.object({
      audio_type: v.pipe(
        v.optional(v.picklist(['both', 'telephony', 'voip', 'thirdParty']), 'both'),
        v.description(
          'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
        ),
      ),
      enforce_login: v.optional(
        v.pipe(v.boolean(), v.description('Only Zoom users who are signed in can join meetings.')),
      ),
      enforce_login_domains: v.optional(
        v.pipe(
          v.string(),
          v.description('Only signed in users with a specified domain can join the meeting. '),
        ),
      ),
      enforce_login_with_domains: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Only signed in users with a specific domain can join meetings.'),
        ),
      ),
      force_pmi_jbh_password: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Require a password for Personal Meetings if attendees can join before host.',
          ),
        ),
      ),
      host_video: v.optional(
        v.pipe(v.boolean(), v.description('Start meetings with the host video on.')),
      ),
      join_before_host: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Allow participants to join the meeting before the host arrives.'),
        ),
      ),
      meeting_password_requirement: v.optional(
        v.pipe(
          v.partial(
            v.object({
              consecutive_characters_length: v.union([
                v.literal(0),
                v.literal(4),
                v.literal(5),
                v.literal(6),
                v.literal(7),
                v.literal(8),
              ]),
              have_letter: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
                ),
              ),
              have_number: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
                ),
              ),
              have_special_character: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, the password must have at least 1 special character (!,@,#...).',
                ),
              ),
              have_upper_and_lower_characters: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, the password must include both uppercase and lowercase characters.',
                ),
              ),
              length: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The minimum length that the meeting/webinar password needs to have.',
                ),
              ),
              only_allow_numeric: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, the password must only contain numbers and no other characters.',
                ),
              ),
              weak_enhance_detection: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, users will be informed if the provided password is weak.',
                ),
              ),
            }),
          ),
          v.description(
            'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
          ),
        ),
      ),
      not_store_meeting_topic: v.optional(
        v.pipe(v.boolean(), v.description('Always display "Zoom Meeting" as the meeting topic.')),
      ),
      participant_video: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Start meetings with the participant video on. Participants can change this setting during the meeting.',
          ),
        ),
      ),
      personal_meeting: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
          ),
        ),
      ),
      require_password_for_instant_meetings: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
          ),
        ),
      ),
      require_password_for_pmi_meetings: v.optional(
        v.pipe(
          v.picklist(['jbh_only', 'all', 'none']),
          v.description(
            'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
          ),
        ),
      ),
      require_password_for_scheduled_meetings: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Require a password for meetings which have already been scheduled\n'),
        ),
      ),
      require_password_for_scheduling_new_meetings: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
          ),
        ),
      ),
      use_pmi_for_instant_meetings: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Use Personal Meeting ID (PMI) when starting an instant meeting\n'),
        ),
      ),
      use_pmi_for_scheduled_meetings: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Use Personal Meeting ID (PMI) when scheduling a meeting\n'),
        ),
      ),
    }),
    v.description('Account Settings: Schedule Meeting.'),
  ),
  v.metadata({ ref: 'AccountSettingsScheduleMeeting' }),
)

export type AccountSettingsScheduleMeeting = v.InferOutput<
  typeof AccountSettingsScheduleMeetingSchema
>

export const AccountSettingsSecuritySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        admin_change_name_pic: v.pipe(
          v.boolean(),
          v.description("Only account administrators can change a user's username and picture."),
        ),
        hide_billing_info: v.pipe(v.boolean(), v.description('Hide billing information.')),
        import_photos_from_devices: v.pipe(
          v.boolean(),
          v.description('Allow users to import photos from a photo library on a  device.'),
        ),
        password_requirement: v.pipe(
          v.partial(
            v.object({
              consecutive_characters_length: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                ),
              ),
              have_special_character: v.pipe(
                v.boolean(),
                v.description(
                  'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                ),
              ),
              minimum_password_length: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(8), v.maxValue(14)),
                v.description(
                  'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                ),
              ),
              weak_enhance_detection: v.pipe(
                v.boolean(),
                v.description(
                  'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                ),
              ),
            }),
          ),
          v.description(
            "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
          ),
        ),
        sign_again_period_for_inactivity_on_client: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
          ),
        ),
        sign_again_period_for_inactivity_on_web: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
          ),
        ),
        sign_in_with_two_factor_auth: v.pipe(
          v.picklist(['all', 'group', 'role', 'none']),
          v.description(
            'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
          ),
        ),
        sign_in_with_two_factor_auth_groups: v.pipe(
          v.array(v.string()),
          v.description(
            'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
          ),
        ),
        sign_in_with_two_factor_auth_roles: v.pipe(
          v.array(v.string()),
          v.description(
            'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
          ),
        ),
      }),
    ),
    v.description(
      '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
    ),
  ),
  v.metadata({ ref: 'AccountSettingsSecurity' }),
)

export type AccountSettingsSecurity = v.InferOutput<typeof AccountSettingsSecuritySchema>

export const AccountSettingsTSPSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        call_out: v.pipe(v.boolean(), v.description('Call Out')),
        call_out_countries: v.pipe(v.array(v.any()), v.description('Call Out Countries/Regions')),
        display_toll_free_numbers: v.pipe(v.boolean(), v.description('Display toll-free numbers')),
        show_international_numbers_link: v.pipe(
          v.boolean(),
          v.description('Show international numbers link on the invitation email'),
        ),
      }),
    ),
    v.description('Account Settings: TSP.'),
  ),
  v.metadata({ ref: 'AccountSettingsTSP' }),
)

export type AccountSettingsTSP = v.InferOutput<typeof AccountSettingsTSPSchema>

export const AccountSettingsTelephonySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audio_conference_info: v.pipe(
          v.string(),
          v.description('Third party audio conference info.'),
        ),
        telephony_regions: v.pipe(
          v.partial(
            v.object({
              allowed_values: v.pipe(
                v.array(v.string()),
                v.description('Telephony region options provided by Zoom to select from.'),
              ),
              selection_values: v.pipe(
                v.array(v.string()),
                v.description(
                  'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                ),
              ),
            }),
          ),
          v.description(
            'Indicates where most of the participants call into or call from duriing a meeting.',
          ),
        ),
        third_party_audio: v.pipe(
          v.boolean(),
          v.description(
            'Users can join the meeting using the existing third party audio configuration.',
          ),
        ),
      }),
    ),
    v.description('Account Settings: Telephony.'),
  ),
  v.metadata({ ref: 'AccountSettingsTelephony' }),
)

export type AccountSettingsTelephony = v.InferOutput<typeof AccountSettingsTelephonySchema>

export const AccountSettingsUpdateTelephonySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audio_conference_info: v.pipe(
          v.string(),
          v.description('Third party audio conference info.'),
        ),
        telephony_regions: v.pipe(
          v.partial(
            v.object({
              selection_values: v.pipe(
                v.array(v.string()),
                v.description(
                  'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                ),
              ),
            }),
          ),
          v.description(
            'Indicates where most of the participants call into or call from duriing a meeting.',
          ),
        ),
        third_party_audio: v.pipe(
          v.boolean(),
          v.description(
            'Users can join the meeting using the existing third party audio configuration.',
          ),
        ),
      }),
    ),
    v.description('Account Settings Update: Telephony.'),
  ),
  v.metadata({ ref: 'AccountSettingsUpdateTelephony' }),
)

export type AccountSettingsUpdateTelephony = v.InferOutput<
  typeof AccountSettingsUpdateTelephonySchema
>

export const AccountSettingsZoomRoomsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        auto_start_stop_scheduled_meetings: v.pipe(
          v.boolean(),
          v.description('Automatic start and stop for scheduled meetings.'),
        ),
        cmr_for_instant_meeting: v.pipe(
          v.boolean(),
          v.description('Cloud recording for instant meetings.'),
        ),
        force_private_meeting: v.pipe(v.boolean(), v.description('Shift all meetings to private.')),
        hide_host_information: v.pipe(
          v.boolean(),
          v.description('Hide host and meeting ID from private meetings.'),
        ),
        list_meetings_with_calendar: v.pipe(
          v.boolean(),
          v.description('Display meeting list with calendar integration.'),
        ),
        start_airplay_manually: v.pipe(
          v.boolean(),
          v.description('Start AirPlay service manually.'),
        ),
        ultrasonic: v.pipe(
          v.boolean(),
          v.description('Automatic direct sharing using an ultrasonic proximity signal.'),
        ),
        upcoming_meeting_alert: v.pipe(v.boolean(), v.description('Upcoming meeting alert.')),
        weekly_system_restart: v.pipe(v.boolean(), v.description('Weekly system restart.')),
        zr_post_meeting_feedback: v.pipe(
          v.boolean(),
          v.description('Zoom Room post meeting feedback.'),
        ),
      }),
    ),
    v.description('Account Settings: Zoom Rooms.'),
  ),
  v.metadata({ ref: 'AccountSettingsZoomRooms' }),
)

export type AccountSettingsZoomRooms = v.InferOutput<typeof AccountSettingsZoomRoomsSchema>

export const AccountUpdateSettingsSchema = v.pipe(
  v.partial(
    v.object({
      email_notification: v.pipe(
        v.partial(
          v.object({
            alternative_host_reminder: v.pipe(
              v.boolean(),
              v.description('Notify when an alternative host is set or removed from a meeting.'),
            ),
            cancel_meeting_reminder: v.pipe(
              v.boolean(),
              v.description('Notify the host and participants when a meeting is cancelled.'),
            ),
            cloud_recording_avaliable_reminder: v.pipe(
              v.boolean(),
              v.description('Notify host when cloud recording is available.'),
            ),
            jbh_reminder: v.pipe(
              v.boolean(),
              v.description('Notify the host when participants join the meeting before them.'),
            ),
            low_host_count_reminder: v.pipe(
              v.boolean(),
              v.description('Notify user when host licenses are running low.'),
            ),
            schedule_for_reminder: v.pipe(
              v.boolean(),
              v.description(
                'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
              ),
            ),
          }),
        ),
        v.description('Account Settings: Notification.'),
      ),
      feature: v.pipe(
        v.partial(
          v.object({
            meeting_capacity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Set the maximum number of participants a host can have in a single meeting.',
              ),
            ),
          }),
        ),
        v.description('Account Settings: Feature.'),
      ),
      in_meeting: v.pipe(
        v.object({
          alert_guest_join: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Identify guest participants in a meeting or webinar.'),
            ),
          ),
          allow_live_streaming: v.optional(
            v.pipe(v.boolean(), v.description('Allow live streaming.')),
          ),
          allow_participants_to_rename: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
              ),
            ),
          ),
          allow_show_zoom_windows: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Show the Zoom desktop application when sharing screens. '),
            ),
          ),
          annotation: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Allow participants to use annotation tools to add information to shared screens.',
              ),
            ),
          ),
          anonymous_question_answer: v.optional(
            v.pipe(v.boolean(), v.description('Allow an anonymous Q&A in a webinar.')),
          ),
          attendee_on_hold: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
            ),
          ),
          auto_answer: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
              ),
            ),
          ),
          auto_saving_chat: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
              ),
            ),
          ),
          breakout_room: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Allow host to split meeting participants into separate, smaller rooms.',
              ),
            ),
          ),
          chat: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Allow meeting participants to send a message that is visible to all participants.',
              ),
            ),
          ),
          closed_caption: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
              ),
            ),
          ),
          co_host: v.optional(
            v.pipe(v.boolean(), v.description('Allow the host to add co-hosts.')),
          ),
          custom_data_center_regions: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
              ),
            ),
          ),
          custom_live_streaming_service: v.optional(
            v.pipe(v.boolean(), v.description('Custom live streaming.')),
          ),
          custom_service_instructions: v.optional(
            v.pipe(v.string(), v.description('Custom service instructions.')),
          ),
          data_center_regions: v.optional(
            v.pipe(
              v.union([
                v.literal('EU'),
                v.literal('HK'),
                v.literal('AU'),
                v.literal('IN'),
                v.literal('TY'),
                v.literal('CN'),
                v.literal('US'),
                v.literal('CA'),
              ]),
              v.description(
                'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
              ),
            ),
          ),
          dscp_audio: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(63)),
              v.description('DSCP audio.'),
            ),
          ),
          dscp_marking: v.optional(v.pipe(v.boolean(), v.description('DSCP marking.'))),
          dscp_video: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(63)),
              v.description('DSCP video.'),
            ),
          ),
          e2e_encryption: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
              ),
            ),
          ),
          entry_exit_chime: v.optional(
            v.pipe(
              v.picklist(['host', 'all', 'none']),
              v.description(
                'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
              ),
            ),
          ),
          far_end_camera_control: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Allow another user to take control of your camera during a meeting.'),
            ),
          ),
          feedback: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
              ),
            ),
          ),
          file_transfer: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
              ),
            ),
          ),
          group_hd: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
              ),
            ),
          ),
          meeting_reactions: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
              ),
            ),
          ),
          original_audio: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Allow users to select original sound in their client settings.'),
            ),
          ),
          p2p_connetion: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Peer to peer connection while only two people are in a meeting.'),
            ),
          ),
          p2p_ports: v.optional(
            v.pipe(v.boolean(), v.description('Peer to peer listening ports range.')),
          ),
          polling: v.optional(
            v.pipe(v.boolean(), v.description('Add "Polls" to the meeting controls.')),
          ),
          ports_range: v.pipe(
            v.optional(v.string(), ''),
            v.description(
              'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
            ),
          ),
          post_meeting_feedback: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Display a thumbs up or down survey at the end of each meeting.'),
            ),
          ),
          private_chat: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Allow a meeting participant to send a private message to another participant.',
              ),
            ),
          ),
          record_play_own_voice: v.optional(
            v.pipe(v.boolean(), v.description('Record and play their own voice.')),
          ),
          remote_control: v.optional(
            v.pipe(v.boolean(), v.description('Allow users to request remote control.')),
          ),
          request_permission_to_unmute: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
              ),
            ),
          ),
          screen_sharing: v.optional(v.pipe(v.boolean(), v.description('Allow screen sharing.'))),
          sending_default_email_invites: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Only show the default email when sending email invites.'),
            ),
          ),
          show_a_join_from_your_browser_link: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
              ),
            ),
          ),
          show_meeting_control_toolbar: v.optional(
            v.pipe(v.boolean(), v.description('Always show the meeting control toolbar.')),
          ),
          stereo_audio: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Allow users to select stereo audio in their client settings.'),
            ),
          ),
          use_html_format_email: v.optional(
            v.pipe(v.boolean(), v.description('Use HTML formatted email for the Outlook plugin.')),
          ),
          virtual_background: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
              ),
            ),
          ),
          virtual_background_settings: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  allow_upload_custom: v.pipe(
                    v.boolean(),
                    v.description('Allow users to upload custom backgrounds.'),
                  ),
                  allow_videos: v.pipe(
                    v.boolean(),
                    v.description('Allow use of videos for virtual backgrounds.'),
                  ),
                  enable: v.pipe(v.boolean(), v.description('Enable virtual background.')),
                  files: v.array(
                    v.partial(
                      v.object({
                        id: v.pipe(v.string(), v.description('Unique identifier of the file.')),
                        is_default: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether or not this file is the default virtual background file.',
                          ),
                        ),
                        name: v.pipe(v.string(), v.description('File name.')),
                        size: v.pipe(v.string(), v.description('File size.')),
                        type: v.pipe(v.string(), v.description('File type.')),
                      }),
                    ),
                  ),
                }),
              ),
              v.description('Settings to manage virtual background.'),
            ),
          ),
          watermark: v.optional(
            v.pipe(v.boolean(), v.description('Add a watermark when viewing a shared screen.')),
          ),
          webinar_question_answer: v.optional(
            v.pipe(v.boolean(), v.description('Allow a Q&A in a webinar.')),
          ),
          whiteboard: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Allow participants to share a whiteboard that includes annotation tools.',
              ),
            ),
          ),
          who_can_share_screen: v.optional(
            v.pipe(
              v.picklist(['host', 'all']),
              v.description(
                'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              ),
            ),
          ),
          who_can_share_screen_when_someone_is_sharing: v.optional(
            v.pipe(
              v.picklist(['host', 'all']),
              v.description(
                'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              ),
            ),
          ),
          workplace_by_facebook: v.optional(
            v.pipe(v.boolean(), v.description('Workplace by facebook.')),
          ),
        }),
        v.description('Account Settings: In Meeting.'),
      ),
      integration: v.pipe(
        v.partial(
          v.object({
            box: v.pipe(
              v.boolean(),
              v.description(
                'Enable users who join a meeting from their mobile device to share content from their Box account.',
              ),
            ),
            dropbox: v.pipe(
              v.boolean(),
              v.description(
                'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
              ),
            ),
            google_calendar: v.pipe(
              v.boolean(),
              v.description('Enable meetings to be scheduled using Google Calendar.'),
            ),
            google_drive: v.pipe(
              v.boolean(),
              v.description(
                'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
              ),
            ),
            kubi: v.pipe(
              v.boolean(),
              v.description(
                'Enable users to control a connected Kubi device from within a Zoom meeting.',
              ),
            ),
            microsoft_one_drive: v.pipe(
              v.boolean(),
              v.description(
                'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
              ),
            ),
          }),
        ),
        v.description('Account Settings: Integration.'),
      ),
      profile: v.partial(
        v.object({
          recording_storage_location: v.partial(
            v.object({
              allowed_values: v.pipe(
                v.array(v.string()),
                v.description(
                  'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                ),
              ),
              value: v.pipe(v.string(), v.description('Abbreviated country code.')),
            }),
          ),
        }),
      ),
      recording: v.pipe(
        v.partial(
          v.object({
            account_user_access_recording: v.pipe(
              v.boolean(),
              v.description(
                'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
              ),
            ),
            allow_recovery_deleted_cloud_recordings: v.pipe(
              v.boolean(),
              v.description(
                'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
              ),
            ),
            archive: v.pipe(
              v.partial(
                v.object({
                  enable: v.pipe(v.boolean(), v.description('Enable the archiving feature.')),
                  settings: v.partial(
                    v.object({
                      audio_file: v.pipe(
                        v.boolean(),
                        v.description('Include in-meeting and/or in-webinar audio in the archive.'),
                      ),
                      cc_transcript_file: v.pipe(
                        v.boolean(),
                        v.description('Include closed caption or transcript in the archive.'),
                      ),
                      chat_file: v.pipe(
                        v.boolean(),
                        v.description('Include in-meeting chat in the archive.'),
                      ),
                      chat_with_sender_email: v.pipe(
                        v.boolean(),
                        v.description('Include user email in in-meeting chat file.'),
                      ),
                      video_file: v.pipe(
                        v.boolean(),
                        v.description('Include in-meeting and/or in-webinar video in the archive.'),
                      ),
                    }),
                  ),
                  type: v.pipe(
                    v.union([v.literal(1), v.literal(2), v.literal(3)]),
                    v.description(
                      'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                    ),
                  ),
                }),
              ),
              v.description(
                '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
              ),
            ),
            auto_delete_cmr: v.pipe(
              v.boolean(),
              v.description(
                'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
              ),
            ),
            auto_delete_cmr_days: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
              ),
            ),
            auto_recording: v.pipe(
              v.picklist(['local', 'cloud', 'none']),
              v.description(
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              ),
            ),
            cloud_recording: v.pipe(
              v.boolean(),
              v.description('Allow hosts to record and save the meeting in the cloud.'),
            ),
            cloud_recording_download: v.pipe(
              v.boolean(),
              v.description('Cloud recording downloads.'),
            ),
            cloud_recording_download_host: v.pipe(
              v.boolean(),
              v.description('Only the host can download cloud recordings.'),
            ),
            host_delete_cloud_recording: v.pipe(
              v.boolean(),
              v.description(
                'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
              ),
            ),
            ip_address_access_control: v.pipe(
              v.partial(
                v.object({
                  enable: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                    ),
                  ),
                  ip_addresses_or_ranges: v.pipe(
                    v.string(),
                    v.description(
                      'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                    ),
                  ),
                }),
              ),
              v.description(
                'Setting to allow cloud recording access only from specific IP address ranges.\n',
              ),
            ),
            local_recording: v.pipe(
              v.boolean(),
              v.description(
                'Allow hosts and participants to record the meeting using a local file.',
              ),
            ),
            prevent_host_access_recording: v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
              ),
            ),
            record_audio_file: v.pipe(v.boolean(), v.description('Record an audio only file.')),
            record_gallery_view: v.pipe(
              v.boolean(),
              v.description('Record the gallery view with a shared screen.'),
            ),
            record_speaker_view: v.pipe(
              v.boolean(),
              v.description('Record the active speaker with a shared screen.'),
            ),
            recording_audio_transcript: v.pipe(
              v.boolean(),
              v.description(
                'Automatically transcribe the audio of the meeting or webinar to the cloud.',
              ),
            ),
            recording_disclaimer: v.pipe(
              v.boolean(),
              v.description('Show a disclaimer to participants before a recording starts\n'),
            ),
            recording_password_requirement: v.pipe(
              v.partial(
                v.object({
                  have_letter: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
                    ),
                  ),
                  have_number: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not password must contain at least one number(1, 2, 3..).',
                    ),
                  ),
                  have_special_character: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not password must contain at least one special character(!, @, #..).',
                    ),
                  ),
                  length: v.pipe(
                    v.pipe(v.number(), v.integer(), v.maxValue(10)),
                    v.description('Minimum required length for the password.'),
                  ),
                  only_allow_numeric: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not password must contain only numeric characters.',
                    ),
                  ),
                }),
              ),
              v.description(
                'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
              ),
            ),
            required_password_for_existing_cloud_recordings: v.pipe(
              v.boolean(),
              v.description('Require a passcode to access existing cloud recordings.'),
            ),
            save_chat_text: v.pipe(
              v.boolean(),
              v.description('Save the chat text from the meeting.'),
            ),
            show_timestamp: v.pipe(v.boolean(), v.description('Add a timestamp to the recording.')),
          }),
        ),
        v.description('Account Settings: Recording.'),
      ),
      schedule_meeting: v.pipe(
        v.object({
          audio_type: v.pipe(
            v.optional(v.picklist(['both', 'telephony', 'voip', 'thirdParty']), 'both'),
            v.description(
              'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
            ),
          ),
          enforce_login: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Only Zoom users who are signed in can join meetings.'),
            ),
          ),
          enforce_login_domains: v.optional(
            v.pipe(
              v.string(),
              v.description('Only signed in users with a specified domain can join the meeting. '),
            ),
          ),
          enforce_login_with_domains: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Only signed in users with a specific domain can join meetings.'),
            ),
          ),
          force_pmi_jbh_password: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Require a password for Personal Meetings if attendees can join before host.',
              ),
            ),
          ),
          host_video: v.optional(
            v.pipe(v.boolean(), v.description('Start meetings with the host video on.')),
          ),
          join_before_host: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Allow participants to join the meeting before the host arrives.'),
            ),
          ),
          meeting_password_requirement: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  consecutive_characters_length: v.union([
                    v.literal(0),
                    v.literal(4),
                    v.literal(5),
                    v.literal(6),
                    v.literal(7),
                    v.literal(8),
                  ]),
                  have_letter: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
                    ),
                  ),
                  have_number: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
                    ),
                  ),
                  have_special_character: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the password must have at least 1 special character (!,@,#...).',
                    ),
                  ),
                  have_upper_and_lower_characters: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the password must include both uppercase and lowercase characters.',
                    ),
                  ),
                  length: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The minimum length that the meeting/webinar password needs to have.',
                    ),
                  ),
                  only_allow_numeric: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the password must only contain numbers and no other characters.',
                    ),
                  ),
                  weak_enhance_detection: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, users will be informed if the provided password is weak.',
                    ),
                  ),
                }),
              ),
              v.description(
                'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
              ),
            ),
          ),
          not_store_meeting_topic: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Always display "Zoom Meeting" as the meeting topic.'),
            ),
          ),
          participant_video: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Start meetings with the participant video on. Participants can change this setting during the meeting.',
              ),
            ),
          ),
          personal_meeting: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
              ),
            ),
          ),
          require_password_for_instant_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              ),
            ),
          ),
          require_password_for_pmi_meetings: v.optional(
            v.pipe(
              v.picklist(['jbh_only', 'all', 'none']),
              v.description(
                'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              ),
            ),
          ),
          require_password_for_scheduled_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Require a password for meetings which have already been scheduled\n'),
            ),
          ),
          require_password_for_scheduling_new_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
              ),
            ),
          ),
          use_pmi_for_instant_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Use Personal Meeting ID (PMI) when starting an instant meeting\n'),
            ),
          ),
          use_pmi_for_scheduled_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Use Personal Meeting ID (PMI) when scheduling a meeting\n'),
            ),
          ),
        }),
        v.description('Account Settings: Schedule Meeting.'),
      ),
      security: v.pipe(
        v.partial(
          v.object({
            admin_change_name_pic: v.pipe(
              v.boolean(),
              v.description(
                "Only account administrators can change a user's username and picture.",
              ),
            ),
            hide_billing_info: v.pipe(v.boolean(), v.description('Hide billing information.')),
            import_photos_from_devices: v.pipe(
              v.boolean(),
              v.description('Allow users to import photos from a photo library on a  device.'),
            ),
            password_requirement: v.pipe(
              v.partial(
                v.object({
                  consecutive_characters_length: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                    ),
                  ),
                  have_special_character: v.pipe(
                    v.boolean(),
                    v.description(
                      'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                    ),
                  ),
                  minimum_password_length: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(8), v.maxValue(14)),
                    v.description(
                      'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                    ),
                  ),
                  weak_enhance_detection: v.pipe(
                    v.boolean(),
                    v.description(
                      'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                    ),
                  ),
                }),
              ),
              v.description(
                "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
              ),
            ),
            sign_again_period_for_inactivity_on_client: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
              ),
            ),
            sign_again_period_for_inactivity_on_web: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
              ),
            ),
            sign_in_with_two_factor_auth: v.pipe(
              v.picklist(['all', 'group', 'role', 'none']),
              v.description(
                'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
              ),
            ),
            sign_in_with_two_factor_auth_groups: v.pipe(
              v.array(v.string()),
              v.description(
                'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
              ),
            ),
            sign_in_with_two_factor_auth_roles: v.pipe(
              v.array(v.string()),
              v.description(
                'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
              ),
            ),
          }),
        ),
        v.description(
          '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
        ),
      ),
      telephony: v.pipe(
        v.partial(
          v.object({
            audio_conference_info: v.pipe(
              v.string(),
              v.description('Third party audio conference info.'),
            ),
            telephony_regions: v.pipe(
              v.partial(
                v.object({
                  selection_values: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                    ),
                  ),
                }),
              ),
              v.description(
                'Indicates where most of the participants call into or call from duriing a meeting.',
              ),
            ),
            third_party_audio: v.pipe(
              v.boolean(),
              v.description(
                'Users can join the meeting using the existing third party audio configuration.',
              ),
            ),
          }),
        ),
        v.description('Account Settings Update: Telephony.'),
      ),
      tsp: v.pipe(
        v.partial(
          v.object({
            call_out: v.pipe(v.boolean(), v.description('Call Out')),
            call_out_countries: v.pipe(
              v.array(v.any()),
              v.description('Call Out Countries/Regions'),
            ),
            display_toll_free_numbers: v.pipe(
              v.boolean(),
              v.description('Display toll-free numbers'),
            ),
            show_international_numbers_link: v.pipe(
              v.boolean(),
              v.description('Show international numbers link on the invitation email'),
            ),
          }),
        ),
        v.description('Account Settings: TSP.'),
      ),
      zoom_rooms: v.pipe(
        v.partial(
          v.object({
            auto_start_stop_scheduled_meetings: v.pipe(
              v.boolean(),
              v.description('Automatic start and stop for scheduled meetings.'),
            ),
            cmr_for_instant_meeting: v.pipe(
              v.boolean(),
              v.description('Cloud recording for instant meetings.'),
            ),
            force_private_meeting: v.pipe(
              v.boolean(),
              v.description('Shift all meetings to private.'),
            ),
            hide_host_information: v.pipe(
              v.boolean(),
              v.description('Hide host and meeting ID from private meetings.'),
            ),
            list_meetings_with_calendar: v.pipe(
              v.boolean(),
              v.description('Display meeting list with calendar integration.'),
            ),
            start_airplay_manually: v.pipe(
              v.boolean(),
              v.description('Start AirPlay service manually.'),
            ),
            ultrasonic: v.pipe(
              v.boolean(),
              v.description('Automatic direct sharing using an ultrasonic proximity signal.'),
            ),
            upcoming_meeting_alert: v.pipe(v.boolean(), v.description('Upcoming meeting alert.')),
            weekly_system_restart: v.pipe(v.boolean(), v.description('Weekly system restart.')),
            zr_post_meeting_feedback: v.pipe(
              v.boolean(),
              v.description('Zoom Room post meeting feedback.'),
            ),
          }),
        ),
        v.description('Account Settings: Zoom Rooms.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AccountUpdateSettings' }),
)

export type AccountUpdateSettings = v.InferOutput<typeof AccountUpdateSettingsSchema>

export const BillingContactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: v.pipe(v.string(), v.description("Billing Contact's address.")),
        apt: v.pipe(v.string(), v.description("Billing Contact's apartment/suite.")),
        city: v.pipe(v.string(), v.description("Billing Contact's city.")),
        country: v.pipe(v.string(), v.description("Billing Contact's country.")),
        email: v.pipe(v.string(), v.description("Billing Contact's email address.")),
        first_name: v.pipe(v.string(), v.description("Billing Contact's first name.")),
        last_name: v.pipe(v.string(), v.description("Billing Contact's last name.")),
        phone_number: v.pipe(v.string(), v.description("Billing Contact's phone number.")),
        state: v.pipe(v.string(), v.description("Billing Contact's state.")),
        zip: v.pipe(v.string(), v.description("Billing Contact's zip/postal code.")),
      }),
    ),
    v.description('Billing Contact object.'),
  ),
  v.metadata({ ref: 'BillingContact' }),
)

export type BillingContact = v.InferOutput<typeof BillingContactSchema>

export const BillingContactRequiredSchema = v.pipe(
  v.pipe(
    v.object({
      address: v.pipe(v.string(), v.description("Billing Contact's address.")),
      apt: v.optional(v.pipe(v.string(), v.description("Billing Contact's apartment/suite."))),
      city: v.pipe(v.string(), v.description("Billing Contact's city.")),
      country: v.pipe(
        v.string(),
        v.description(
          "Billing Contact's Country [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) in abbreviated format.",
        ),
      ),
      email: v.pipe(v.string(), v.description("Billing Contact's email address.")),
      first_name: v.pipe(v.string(), v.description("Billing Contact's first name.")),
      last_name: v.pipe(v.string(), v.description("Billing Contact's last name.")),
      phone_number: v.pipe(v.string(), v.description("Billing Contact's phone number.")),
      state: v.pipe(v.string(), v.description("Billing Contact's state.")),
      zip: v.pipe(v.string(), v.description("Billing Contact's zip/postal code.")),
    }),
    v.description('Billing Contact object.'),
  ),
  v.metadata({ ref: 'BillingContactRequired' }),
)

export type BillingContactRequired = v.InferOutput<typeof BillingContactRequiredSchema>

export const ChannelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('Channel Id.')),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description('Name of the channel.'),
        ),
        type: v.pipe(
          v.union([v.literal(1), v.literal(2), v.literal(3)]),
          v.description(
            'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
          ),
        ),
      }),
    ),
    v.description(
      'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
    ),
  ),
  v.metadata({ ref: 'Channel' }),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const CloudArchivedFilesSchema = v.pipe(
  v.strictObject({
    archive_files: v.pipe(
      v.array(
        v.union([
          v.strictObject({
            download_url: v.pipe(
              v.string(),
              v.description(
                'The URL where the archived file can be downloaded. To download the archived file of a meeting or a webinar hosted in your account, create a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example. Example: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{Your-JWT}}`.<br>If a user has authorized and installed your OAuth app that supports archiving, use the user’s [OAuth access token(https://marketplace.zoom.us/docs/guides/auth/oauth) to download the file.<br>For example: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{ OAuth Access Token }}`.',
              ),
            ),
            file_extension: v.pipe(
              v.string(),
              v.description('The file extension of the recording.'),
            ),
            file_size: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The file size of the recording.'),
            ),
            file_type: v.pipe(
              v.string(),
              v.description(
                'The file type of the recording. The value of this field could be one of the following:`MP4`: Video file of the recording.<br>`M4A`: Audio-only file of the recording.<br>`TRANSCRIPT`: Transcription file of the recording in VTT format.<br>`CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format. See [Managing and sharing cloud recordings](https://support.zoom.us/hc/en-us/articles/205347605-Managing-and-sharing-cloud-recordings#h_9898497b-e736-4980-a749-d55608f10773) for details.',
              ),
            ),
            id: v.pipe(v.string(), v.description('The unique identifier of the archived file.')),
            recording_type: v.pipe(
              v.string(),
              v.description(
                'The value of this field can be one of the following:* `shared_screen_with_speaker_view(CC)`* `shared_screen_with_speaker_view`* `shared_screen_with_gallery_view`* `speaker_view`* `gallery_view`* `shared_screen`* `audio_only`* `audio_transcript`* `chat_file`,* `active_speaker`* `host_video`. See [Managing and sharing cloud recordings](https://support.zoom.us/hc/en-us/articles/205347605-Managing-and-sharing-cloud-recordings#h_9898497b-e736-4980-a749-d55608f10773) for details.',
              ),
            ),
            status: v.pipe(v.string(), v.description('Status of the archived file.')),
          }),
        ]),
      ),
      v.description('An explanation about the purpose of this instance.'),
    ),
    duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('The duration.')),
    host_id: v.pipe(
      v.string(),
      v.description('The ID of the user who set as the host of the meeting.'),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The Meeting ID, also known as the meeting number in long (int64) format.'),
    ),
    recording_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of recording files returned in the response of this API call.'),
    ),
    start_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Meeting start time.'),
    ),
    timezone: v.pipe(v.string(), v.description('Timezone to format the meeting start time.')),
    topic: v.pipe(v.string(), v.description('The meeting topic.')),
    total_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total size of the archive.'),
    ),
    type: v.pipe(
      v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(8)]),
      v.description(
        'The meeting type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
      ),
    ),
    uuid: v.pipe(
      v.string(),
      v.description(
        'The Unique Meeting ID. Each meeting instance will generate its own Meeting UUID.',
      ),
    ),
  }),
  v.metadata({ ref: 'CloudArchivedFiles' }),
)

export type CloudArchivedFiles = v.InferOutput<typeof CloudArchivedFilesSchema>

export const CreateWebinarSettingsSchema = v.pipe(
  v.pipe(
    v.object({
      allow_multiple_devices: v.optional(
        v.pipe(v.boolean(), v.description('Allow attendees to join from multiple devices.')),
      ),
      alternative_hosts: v.optional(
        v.pipe(
          v.string(),
          v.description('Alternative host emails or IDs. Multiple values separated by comma.'),
        ),
      ),
      approval_type: v.pipe(
        v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
        v.description(
          'The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
        ),
      ),
      attendees_and_panelists_reminder_email_notification: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enable: v.pipe(
                v.boolean(),
                v.description(
                  '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                ),
              ),
              type: v.pipe(
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                ]),
                v.description(
                  '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                ),
              ),
            }),
          ),
          v.description('Send reminder email to attendees and panelists.'),
        ),
      ),
      audio: v.pipe(
        v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
        v.description('Determine how participants can join the audio portion of the meeting.'),
      ),
      authentication_domains: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the Webinar. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
          ),
        ),
      ),
      authentication_option: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specify the authentication type for users to join a Webinar with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
          ),
        ),
      ),
      auto_recording: v.pipe(
        v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
        v.description(
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
        ),
      ),
      close_registration: v.optional(
        v.pipe(v.boolean(), v.description('Close registration after event date.')),
      ),
      contact_email: v.optional(
        v.pipe(v.string(), v.description('Contact email for registration')),
      ),
      contact_name: v.optional(v.pipe(v.string(), v.description('Contact name for registration'))),
      email_language: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
          ),
        ),
      ),
      enforce_login: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Only signed-in users can join this meeting. \n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "meeting_authentication", "authentication_option" and/or "authentication_domains" fields to establish the authentication mechanism for this Webinar. ',
          ),
        ),
      ),
      enforce_login_domains: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Only signed-in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "authentication_domains" field for this Webinar. ',
          ),
        ),
      ),
      follow_up_absentees_email_notification: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enable: v.pipe(
                v.boolean(),
                v.description(
                  '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                ),
              ),
              type: v.pipe(
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                ]),
                v.description(
                  '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                ),
              ),
            }),
          ),
          v.description('Send follow-up email to absentees.'),
        ),
      ),
      follow_up_attendees_email_notification: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enable: v.pipe(
                v.boolean(),
                v.description(
                  '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                ),
              ),
              type: v.pipe(
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                ]),
                v.description(
                  '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                ),
              ),
            }),
          ),
          v.description('Send follow-up email to attendees.'),
        ),
      ),
      global_dial_in_countries: v.optional(
        v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
      ),
      hd_video: v.pipe(v.optional(v.boolean(), false), v.description('Default to HD video.')),
      host_video: v.optional(
        v.pipe(v.boolean(), v.description('Start video when host joins webinar.')),
      ),
      meeting_authentication: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
          ),
        ),
      ),
      on_demand: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Make the webinar on-demand'),
      ),
      panelists_invitation_email_notification: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
          ),
        ),
      ),
      panelists_video: v.optional(
        v.pipe(v.boolean(), v.description('Start video when panelists join webinar.')),
      ),
      post_webinar_survey: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Zoom will open a survey page in attendees' browsers after leaving the webinar",
          ),
        ),
      ),
      practice_session: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Enable practice session.'),
      ),
      question_and_answer: v.optional(
        v.pipe(
          v.partial(
            v.object({
              allow_anonymous_questions: v.pipe(
                v.boolean(),
                v.description(
                  '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                ),
              ),
              answer_questions: v.pipe(
                v.picklist(['only', 'all']),
                v.description(
                  'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                ),
              ),
              attendees_can_comment: v.pipe(
                v.boolean(),
                v.description(
                  '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                ),
              ),
              attendees_can_upvote: v.pipe(
                v.boolean(),
                v.description(
                  '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                ),
              ),
              enable: v.pipe(
                v.boolean(),
                v.description(
                  "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                ),
              ),
            }),
          ),
          v.description(
            "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
          ),
        ),
      ),
      registrants_email_notification: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
          ),
        ),
      ),
      registrants_restrict_number: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20000)), 0),
        v.description(
          'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
        ),
      ),
      registration_type: v.pipe(
        v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
        v.description(
          'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
        ),
      ),
      show_share_button: v.optional(
        v.pipe(v.boolean(), v.description('Show social share buttons on the registration page.')),
      ),
      survey_url: v.optional(
        v.pipe(v.string(), v.description('Survey url for post webinar survey')),
      ),
    }),
    v.description('Create Webinar settings.'),
  ),
  v.metadata({ ref: 'CreateWebinarSettings' }),
)

export type CreateWebinarSettings = v.InferOutput<typeof CreateWebinarSettingsSchema>

export const CustomQuestionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ title: v.string(), value: v.string() })),
    v.description('Custom Question.'),
  ),
  v.metadata({ ref: 'CustomQuestion' }),
)

export type CustomQuestion = v.InferOutput<typeof CustomQuestionSchema>

export const DateTimeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        from: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Start Date.'),
        ),
        to: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('End Date.'),
        ),
      }),
    ),
    v.description('DateTime Object.'),
  ),
  v.metadata({ ref: 'DateTime' }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const DeviceSchema = v.pipe(
  v.pipe(
    v.object({
      encryption: v.pipe(
        v.picklist(['auto', 'yes', 'no']),
        v.description('Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.'),
      ),
      ip: v.pipe(v.string(), v.description('Device IP.')),
      name: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Device name.')),
      protocol: v.pipe(
        v.picklist(['H.323', 'SIP']),
        v.description('Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.'),
      ),
    }),
    v.description('The H.323/SIP device object.'),
  ),
  v.metadata({ ref: 'Device' }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const DeviceListSchema = v.pipe(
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
              v.description('The total number of all the records available across pages.'),
            ),
          ),
        }),
        v.description('Pagination Object.'),
      ),
      v.partial(
        v.object({
          devices: v.pipe(
            v.array(
              v.intersect([
                v.partial(v.object({ id: v.pipe(v.string(), v.description('Device ID.')) })),
                v.pipe(
                  v.object({
                    encryption: v.pipe(
                      v.picklist(['auto', 'yes', 'no']),
                      v.description(
                        'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
                      ),
                    ),
                    ip: v.pipe(v.string(), v.description('Device IP.')),
                    name: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(64)),
                      v.description('Device name.'),
                    ),
                    protocol: v.pipe(
                      v.picklist(['H.323', 'SIP']),
                      v.description('Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.'),
                    ),
                  }),
                  v.description('The H.323/SIP device object.'),
                ),
              ]),
            ),
            v.description('List of H.323/SIP Device objects.'),
          ),
        }),
      ),
    ]),
    v.description('List of H.323/SIP Devices.'),
  ),
  v.metadata({ ref: 'DeviceList' }),
)

export type DeviceList = v.InferOutput<typeof DeviceListSchema>

export const DomainsListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        domains: v.pipe(
          v.array(
            v.partial(
              v.object({
                domain: v.pipe(v.string(), v.description('Domain name.')),
                status: v.pipe(v.string(), v.description('Domain status.')),
              }),
            ),
          ),
          v.description('List of managed domain objects.'),
        ),
        total_records: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total records.')),
      }),
    ),
    v.description('List of managed domains.'),
  ),
  v.metadata({ ref: 'DomainsList' }),
)

export type DomainsList = v.InferOutput<typeof DomainsListSchema>

export const GroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Group name.')),
        total_members: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of members in this group.'),
        ),
      }),
    ),
    v.description('Group object.'),
  ),
  v.metadata({ ref: 'Group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        groups: v.pipe(
          v.array(
            v.intersect([
              v.partial(v.object({ id: v.pipe(v.string(), v.description('Group ID.')) })),
              v.pipe(
                v.partial(
                  v.object({
                    name: v.pipe(v.string(), v.description('Group name.')),
                    total_members: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Total number of members in this group.'),
                    ),
                  }),
                ),
                v.description('Group object.'),
              ),
            ]),
          ),
          v.description('List of Group objects.'),
        ),
        total_records: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total records.')),
      }),
    ),
    v.description('List of Groups.'),
  ),
  v.metadata({ ref: 'GroupList' }),
)

export type GroupList = v.InferOutput<typeof GroupListSchema>

export const GroupMemberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.description('User email.')),
        first_name: v.pipe(v.string(), v.description('User first name.')),
        id: v.pipe(v.string(), v.description('User ID.')),
        last_name: v.pipe(v.string(), v.description('User last name.')),
        type: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('User type.<br>\n`1` - Basic<br> `2` - Licensed<br> \n`3` - On-prem'),
        ),
      }),
    ),
    v.description('Group member object.'),
  ),
  v.metadata({ ref: 'GroupMember' }),
)

export type GroupMember = v.InferOutput<typeof GroupMemberSchema>

export const GroupMemberListSchema = v.pipe(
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
              v.description('The total number of all the records available across pages.'),
            ),
          ),
        }),
        v.description('Pagination Object.'),
      ),
      v.partial(
        v.object({
          members: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    email: v.pipe(v.string(), v.description('User email.')),
                    first_name: v.pipe(v.string(), v.description('User first name.')),
                    id: v.pipe(v.string(), v.description('User ID.')),
                    last_name: v.pipe(v.string(), v.description('User last name.')),
                    type: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'User type.<br>\n`1` - Basic<br> `2` - Licensed<br> \n`3` - On-prem',
                      ),
                    ),
                  }),
                ),
                v.description('Group member object.'),
              ),
            ),
            v.description('List of Group member objects.'),
          ),
        }),
      ),
    ]),
    v.description('List of Group Members.'),
  ),
  v.metadata({ ref: 'GroupMemberList' }),
)

export type GroupMemberList = v.InferOutput<typeof GroupMemberListSchema>

export const GroupUserSettingsAuthenticationSchema = v.pipe(
  v.union([
    v.partial(
      v.object({
        authentication_options: v.pipe(
          v.array(
            v.partial(
              v.object({
                default_option: v.pipe(v.boolean(), v.description('Authentication default option')),
                domains: v.pipe(v.string(), v.description('Authentication domains')),
                id: v.pipe(v.string(), v.description('Authentication id')),
                name: v.pipe(v.string(), v.description('Authentication name')),
                type: v.pipe(
                  v.picklist([
                    'enforce_login',
                    'enforce_login_with_same_account',
                    'enforce_login_with_domains',
                  ]),
                  v.description(
                    ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                  ),
                ),
                visible: v.pipe(v.boolean(), v.description('Authentication visible')),
              }),
            ),
          ),
          v.description('Meeting Authentication Options'),
        ),
        meeting_authentication: v.pipe(
          v.boolean(),
          v.description('Only authenticated users can join meetings'),
        ),
      }),
    ),
    v.partial(
      v.object({
        authentication_options: v.pipe(
          v.array(
            v.partial(
              v.object({
                default_option: v.pipe(v.boolean(), v.description('Authentication default option')),
                domains: v.pipe(v.string(), v.description('Authentication domians')),
                id: v.pipe(v.string(), v.description('Authentication id')),
                name: v.pipe(v.string(), v.description('Authentication name')),
                type: v.pipe(
                  v.picklist(['internally', 'enforce_login', 'enforce_login_with_domains']),
                  v.description('Authentication type'),
                ),
                visible: v.pipe(v.boolean(), v.description('Authentication visible')),
              }),
            ),
          ),
          v.description('Authentication Options'),
        ),
        recording_authentication: v.pipe(
          v.boolean(),
          v.description('Only authenticated users can view cloud recordings'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'GroupUserSettingsAuthentication' }),
)

export type GroupUserSettingsAuthentication = v.InferOutput<
  typeof GroupUserSettingsAuthenticationSchema
>

export const GroupUserSettingsAuthenticationUpdateSchema = v.pipe(
  v.union([
    v.partial(
      v.object({
        authentication_option: v.pipe(
          v.partial(
            v.object({
              action: v.pipe(
                v.picklist(['update', 'show', 'hide']),
                v.description('Authentication action'),
              ),
              default_option: v.pipe(v.boolean(), v.description('Authentication default option')),
              domains: v.pipe(v.string(), v.description('Authentication domains')),
              id: v.pipe(v.string(), v.description('Authentication id')),
              name: v.pipe(v.string(), v.description('Authentication name')),
              type: v.pipe(
                v.picklist([
                  'enforce_login',
                  'enforce_login_with_same_account',
                  'enforce_login_with_domains',
                ]),
                v.description(
                  ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                ),
              ),
            }),
          ),
          v.description('Meeting Authentication Options'),
        ),
        meeting_authentication: v.pipe(
          v.boolean(),
          v.description('Only authenticated users can join meetings'),
        ),
      }),
    ),
    v.partial(
      v.object({
        authentication_option: v.pipe(
          v.partial(
            v.object({
              action: v.pipe(
                v.picklist(['update', 'show', 'hide']),
                v.description('Authentication action'),
              ),
              default_option: v.pipe(v.boolean(), v.description('Authentication default option')),
              domians: v.pipe(v.string(), v.description('Authentication domians')),
              id: v.pipe(v.string(), v.description('Authentication id')),
              name: v.pipe(v.string(), v.description('Authentication name')),
              type: v.pipe(
                v.picklist(['internally', 'enforce_login', 'enforce_login_with_domains']),
                v.description('Authentication type'),
              ),
            }),
          ),
          v.description('Authentication Options'),
        ),
        recording_authentication: v.pipe(
          v.boolean(),
          v.description('Only authenticated users can view cloud recordings'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'GroupUserSettingsAuthenticationUpdate' }),
)

export type GroupUserSettingsAuthenticationUpdate = v.InferOutput<
  typeof GroupUserSettingsAuthenticationUpdateSchema
>

export const IMGroupSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('Group name.')),
            total_members: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Total number of members in this group.'),
            ),
          }),
        ),
        v.description('Group object.'),
      ),
      v.object({
        search_by_account: v.optional(
          v.pipe(v.boolean(), v.description('Members can search for others under same account.')),
        ),
        search_by_domain: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Members can search for others in the same email domain.'),
          ),
        ),
        search_by_ma_account: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Members can search for others under same master account - including all sub accounts.',
            ),
          ),
        ),
        type: v.pipe(
          v.optional(v.picklist(['normal', 'shared', 'restricted']), 'normal'),
          v.description(
            'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
          ),
        ),
      }),
    ]),
    v.description('IM group object.'),
  ),
  v.metadata({ ref: 'IMGroup' }),
)

export type IMGroup = v.InferOutput<typeof IMGroupSchema>

export const IMGroupListSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          total_records: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of records returned.'),
          ),
        }),
      ),
      v.partial(
        v.object({
          groups: v.pipe(
            v.array(
              v.intersect([
                v.partial(v.object({ id: v.pipe(v.string(), v.description('IM group ID.')) })),
                v.pipe(
                  v.intersect([
                    v.pipe(
                      v.partial(
                        v.object({
                          name: v.pipe(v.string(), v.description('Group name.')),
                          total_members: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Total number of members in this group.'),
                          ),
                        }),
                      ),
                      v.description('Group object.'),
                    ),
                    v.object({
                      search_by_account: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('Members can search for others under same account.'),
                        ),
                      ),
                      search_by_domain: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('Members can search for others in the same email domain.'),
                        ),
                      ),
                      search_by_ma_account: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Members can search for others under same master account - including all sub accounts.',
                          ),
                        ),
                      ),
                      type: v.pipe(
                        v.optional(v.picklist(['normal', 'shared', 'restricted']), 'normal'),
                        v.description(
                          'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
                        ),
                      ),
                    }),
                  ]),
                  v.description('IM group object.'),
                ),
              ]),
            ),
            v.description('List of group objects.'),
          ),
        }),
      ),
    ]),
    v.description('List of IM Groups.'),
  ),
  v.metadata({ ref: 'IMGroupList' }),
)

export type IMGroupList = v.InferOutput<typeof IMGroupListSchema>

export const MeetingSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.object({
        agenda: v.optional(v.pipe(v.string(), v.description('Meeting description.'))),
        duration: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Meeting duration (minutes). Used for scheduled meetings only.'),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Password to join the meeting. Password may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
            ),
          ),
        ),
        recurrence: v.optional(
          v.pipe(
            v.object({
              end_date_time: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                  ),
                ),
              ),
              end_times: v.pipe(
                v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
                v.description(
                  'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                ),
              ),
              monthly_day: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 1),
                v.description(
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                ),
              ),
              monthly_week: v.optional(
                v.pipe(
                  v.union([v.literal(-1), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
                  v.description(
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                  ),
                ),
              ),
              monthly_week_day: v.optional(
                v.pipe(
                  v.union([
                    v.literal(1),
                    v.literal(2),
                    v.literal(3),
                    v.literal(4),
                    v.literal(5),
                    v.literal(6),
                    v.literal(7),
                  ]),
                  v.description(
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                  ),
                ),
              ),
              repeat_interval: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                  ),
                ),
              ),
              type: v.pipe(
                v.union([v.literal(1), v.literal(2), v.literal(3)]),
                v.description(
                  'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                ),
              ),
              weekly_days: v.pipe(
                v.optional(v.picklist(['1', '2', '3', '4', '5', '6', '7']), '1'),
                v.description(
                  'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                ),
              ),
            }),
            v.description(
              'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
            ),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.object({
              allow_multiple_devices: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                  ),
                ),
              ),
              alternative_hosts: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                  ),
                ),
              ),
              alternative_hosts_email_notification: v.pipe(
                v.optional(v.boolean(), true),
                v.description(
                  'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                ),
              ),
              approval_type: v.pipe(
                v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
                v.description(
                  'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                ),
              ),
              approved_or_denied_countries_or_regions: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      approved_list: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'List of countries/regions from where participants can join this meeting. ',
                        ),
                      ),
                      denied_list: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'List of countries/regions from where participants can not join this meeting. ',
                        ),
                      ),
                      enable: v.pipe(
                        v.boolean(),
                        v.description(
                          '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                        ),
                      ),
                      method: v.pipe(
                        v.picklist(['approve', 'deny']),
                        v.description(
                          'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Approve or block users from specific regions/countries from joining this meeting. \n',
                  ),
                ),
              ),
              audio: v.pipe(
                v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
                v.description(
                  'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                ),
              ),
              authentication_domains: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                  ),
                ),
              ),
              authentication_exception: v.optional(
                v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        email: v.pipe(
                          v.pipe(v.string(), v.email()),
                          v.description('Email address of the participant.'),
                        ),
                        name: v.pipe(v.string(), v.description('Name of the participant.')),
                      }),
                    ),
                  ),
                  v.description(
                    'The participants added here will receive unique meeting invite links and bypass authentication.',
                  ),
                ),
              ),
              authentication_name: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                  ),
                ),
              ),
              authentication_option: v.optional(
                v.pipe(v.string(), v.description('Meeting authentication option id.')),
              ),
              auto_recording: v.pipe(
                v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
                v.description(
                  'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                ),
              ),
              breakout_room: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      enable: v.pipe(
                        v.boolean(),
                        v.description(
                          'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                        ),
                      ),
                      rooms: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              name: v.pipe(v.string(), v.description('Name of the breakout room.')),
                              participants: v.pipe(
                                v.array(v.string()),
                                v.description(
                                  'Email addresses of the participants who are to be assigned to the breakout room.',
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.description('Create room(s).'),
                      ),
                    }),
                  ),
                  v.description(
                    'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                  ),
                ),
              ),
              close_registration: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Close registration after event date'),
              ),
              cn_meeting: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Host meeting in China.'),
              ),
              contact_email: v.optional(
                v.pipe(v.string(), v.description('Contact email for registration')),
              ),
              contact_name: v.optional(
                v.pipe(v.string(), v.description('Contact name for registration')),
              ),
              custom_keys: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          key: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(64)),
                            v.description('Custom key associated with the user.'),
                          ),
                          value: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(256)),
                            v.description('Value of the custom key associated with the user.'),
                          ),
                        }),
                      ),
                    ),
                    v.maxLength(10),
                  ),
                  v.description('Custom keys and values assigned to the meeting.'),
                ),
              ),
              encryption_type: v.optional(
                v.pipe(
                  v.picklist(['enhanced_encryption', 'e2ee']),
                  v.description(
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  ),
                ),
              ),
              enforce_login: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                  ),
                ),
              ),
              enforce_login_domains: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                  ),
                ),
              ),
              global_dial_in_countries: v.optional(
                v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
              ),
              global_dial_in_numbers: v.optional(
                v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        city: v.pipe(
                          v.string(),
                          v.description('City of the number, if any. For example, Chicago.'),
                        ),
                        country: v.pipe(
                          v.string(),
                          v.description('Country code. For example, BR.'),
                        ),
                        country_name: v.pipe(
                          v.string(),
                          v.description('Full name of country. For example, Brazil.'),
                        ),
                        number: v.pipe(
                          v.string(),
                          v.description('Phone number. For example, +1 2332357613.'),
                        ),
                        type: v.pipe(
                          v.picklist(['toll', 'tollfree']),
                          v.description('Type of number. '),
                        ),
                      }),
                    ),
                  ),
                  v.description('Global Dial-in Countries/Regions'),
                ),
              ),
              host_video: v.optional(
                v.pipe(v.boolean(), v.description('Start video when the host joins the meeting.')),
              ),
              in_meeting: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Host meeting in India.'),
              ),
              jbh_time: v.optional(
                v.pipe(
                  v.union([v.literal(0), v.literal(5), v.literal(10)]),
                  v.description(
                    'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                  ),
                ),
              ),
              join_before_host: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                ),
              ),
              language_interpretation: v.optional(
                v.partial(
                  v.object({
                    enable: v.boolean(),
                    interpreters: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            email: v.pipe(
                              v.pipe(v.string(), v.email()),
                              v.description('Email address of the interpreter.'),
                            ),
                            languages: v.pipe(
                              v.string(),
                              v.description(
                                'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description('Information associated with the interpreter.'),
                    ),
                  }),
                ),
              ),
              meeting_authentication: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('`true`- Only authenticated users can join meetings.'),
                ),
              ),
              mute_upon_entry: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Mute participants upon entry.'),
              ),
              participant_video: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Start video when participants join the meeting.'),
                ),
              ),
              registrants_confirmation_email: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Send confirmation email to registrants upon successful registration.',
                  ),
                ),
              ),
              registrants_email_notification: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                  ),
                ),
              ),
              registration_type: v.pipe(
                v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
                v.description(
                  'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                ),
              ),
              show_share_button: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                  ),
                ),
              ),
              use_pmi: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                ),
              ),
              waiting_room: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Enable waiting room'),
              ),
              watermark: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Add watermark when viewing a shared screen.'),
              ),
            }),
            v.description('Meeting settings.'),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and specify the time zone. This is only used for scheduled meetings and recurring meetings with a fixed time.",
            ),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
            ),
          ),
        ),
        topic: v.optional(v.pipe(v.string(), v.description('Meeting topic.'))),
        tracking_fields: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  field: v.pipe(v.string(), v.description('Tracking fields type')),
                  value: v.pipe(v.string(), v.description('Tracking fields value')),
                }),
              ),
            ),
            v.description('Tracking fields'),
          ),
        ),
        type: v.pipe(
          v.optional(v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(8)]), 2),
          v.description(
            'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
          ),
        ),
      }),
      v.description('Base object for sessions.'),
    ),
    v.description('Meeting object.'),
  ),
  v.metadata({ ref: 'Meeting' }),
)

export type Meeting = v.InferOutput<typeof MeetingSchema>

export const MeetingCreateSchema = v.pipe(
  v.pipe(
    v.object({
      agenda: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('Meeting description.')),
      ),
      duration: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Meeting duration (minutes). Used for scheduled meetings only.'),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(10)),
          v.description(
            'Passcode to join the meeting. By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
          ),
        ),
      ),
      recurrence: v.optional(
        v.pipe(
          v.object({
            end_date_time: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                ),
              ),
            ),
            end_times: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
              v.description(
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              ),
            ),
            monthly_day: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 1),
              v.description(
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              ),
            ),
            monthly_week: v.optional(
              v.pipe(
                v.union([v.literal(-1), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
                v.description(
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                ),
              ),
            ),
            monthly_week_day: v.optional(
              v.pipe(
                v.union([
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                ]),
                v.description(
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                ),
              ),
            ),
            repeat_interval: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                ),
              ),
            ),
            type: v.pipe(
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
              v.description(
                'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
              ),
            ),
            weekly_days: v.pipe(
              v.optional(v.picklist(['1', '2', '3', '4', '5', '6', '7']), '1'),
              v.description(
                'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
              ),
            ),
          }),
          v.description(
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
          ),
        ),
      ),
      schedule_for: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If you would like to schedule this meeting for someone else in your account, provide the Zoom user id or email address of the user here.',
          ),
        ),
      ),
      settings: v.optional(
        v.pipe(
          v.object({
            additional_data_center_regions: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'Enable additional [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) for this meeting. Provide the value in the form of array of country code(s) for the countries which are available as data center regions in the [account settings](https://zoom.us/account/setting) but have been opt out of in the user settings. For instance, let\'s say that in your account settings, the data center regions that have been selected are Europe, Honkong, Australia, India, Latin America, Japan, China, United States,and Canada. The complete list of available data center regions for your account is: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]. In [user settings](https://zoom.us/profile/setting), you have opted out of India(IN) and Japan(TY) for meeting and webinar traffic routing. If you would like, you can still include India and Japan as additional data centers for this meeting using this field. To include India and Japan as additional data center regions, you would provide ["IN", "TY"] as the value.',
                ),
              ),
            ),
            allow_multiple_devices: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, attendees will be allowed to join a meeting from multiple devices.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
                ),
              ),
            ),
            alternative_hosts: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "Alternative host's emails or IDs: multiple values separated by a comma.",
                ),
              ),
            ),
            alternative_hosts_email_notification: v.pipe(
              v.optional(v.boolean(), true),
              v.description(
                'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
              ),
            ),
            approval_type: v.pipe(
              v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
              v.description(
                'The default value is `2`. To enable registration required, set the approval type to `0` or `1`. Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              ),
            ),
            approved_or_denied_countries_or_regions: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    approved_list: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'List of countries/regions from where participants can join this meeting. ',
                      ),
                    ),
                    denied_list: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'List of countries/regions from where participants can not join this meeting. ',
                      ),
                    ),
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                      ),
                    ),
                    method: v.pipe(
                      v.picklist(['approve', 'deny']),
                      v.description(
                        'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Approve or block users from specific regions/countries from joining this meeting. \n',
                ),
              ),
            ),
            audio: v.pipe(
              v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
              v.description(
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
              ),
            ),
            authentication_domains: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the meeting. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
                ),
              ),
            ),
            authentication_option: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Specify the authentication type for users to join a meeting with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
                ),
              ),
            ),
            auto_recording: v.pipe(
              v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
              v.description(
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              ),
            ),
            breakout_room: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                      ),
                    ),
                    rooms: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            name: v.pipe(v.string(), v.description('Name of the breakout room.')),
                            participants: v.pipe(
                              v.array(v.string()),
                              v.description(
                                'Email addresses of the participants who are to be assigned to the breakout room.',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description('Create room(s).'),
                    ),
                  }),
                ),
                v.description(
                  'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                ),
              ),
            ),
            close_registration: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Close registration after event date'),
            ),
            cn_meeting: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Host meeting in China.'),
            ),
            contact_email: v.optional(
              v.pipe(v.string(), v.description('Contact email for registration')),
            ),
            contact_name: v.optional(
              v.pipe(v.string(), v.description('Contact name for registration')),
            ),
            encryption_type: v.optional(
              v.pipe(
                v.picklist(['enhanced_encryption', 'e2ee']),
                v.description(
                  'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                ),
              ),
            ),
            global_dial_in_countries: v.optional(
              v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
            ),
            host_video: v.optional(
              v.pipe(v.boolean(), v.description('Start video when the host joins the meeting.')),
            ),
            in_meeting: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Host meeting in India.'),
            ),
            jbh_time: v.optional(
              v.pipe(
                v.union([v.literal(0), v.literal(5), v.literal(10)]),
                v.description(
                  'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                ),
              ),
            ),
            join_before_host: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Allow participants to join the meeting before the host starts the meeting. This field can only used for scheduled or recurring meetings.\n\n**Note:** If waiting room is enabled, the **join before host** setting will be disabled.',
              ),
            ),
            language_interpretation: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicate whether or not you would like to enable [language interpretation](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for this meeting.',
                      ),
                    ),
                    interpreters: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            email: v.pipe(
                              v.pipe(v.string(), v.email()),
                              v.description('Email address of the interpreter.'),
                            ),
                            languages: v.pipe(
                              v.string(),
                              v.description(
                                'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description('Information associated with the interpreter.'),
                    ),
                  }),
                ),
                v.description(
                  "Language interpretation [settings](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for meetings. \n\n**Note:** This feature is only available on certain Webinar add-on, Education, Business and higher plans. If this feature is not enabled on the host's account, this setting will not be applied for the meeting.",
                ),
              ),
            ),
            meeting_authentication: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
                ),
              ),
            ),
            mute_upon_entry: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Mute participants upon entry.'),
            ),
            participant_video: v.optional(
              v.pipe(v.boolean(), v.description('Start video when participants join the meeting.')),
            ),
            registrants_email_notification: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                ),
              ),
            ),
            registration_type: v.pipe(
              v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
              v.description(
                'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
              ),
            ),
            show_share_button: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, the registration page for the meeting will include social share buttons.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
                ),
              ),
            ),
            use_pmi: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Use Personal Meeting ID instead of an automatically generated meeting ID. It can only be used for scheduled meetings, instant meetings and recurring meetings with no fixed time.',
              ),
            ),
            waiting_room: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Enable waiting room. Note that if the value of this field is set to `true`, it will override and disable the `join_before_host` setting.',
                ),
              ),
            ),
            watermark: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Add watermark when viewing a shared screen.'),
            ),
          }),
          v.description('Meeting settings.'),
        ),
      ),
      start_time: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Meeting start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`. Example: "2020-03-31T12:02:00Z"\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
          ),
        ),
      ),
      template_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier of the **admin meeting template**. To create admin meeting templates, contact the Zoom support team.\n\nUse this field if you would like to [schedule the meeting from a admin meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/listmeetingtemplates) API.',
          ),
        ),
      ),
      timezone: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
          ),
        ),
      ),
      topic: v.optional(v.pipe(v.string(), v.description('Meeting topic.'))),
      tracking_fields: v.optional(
        v.pipe(
          v.array(
            v.object({
              field: v.pipe(v.string(), v.description('Label of the tracking field.')),
              value: v.optional(v.pipe(v.string(), v.description('Tracking fields value'))),
            }),
          ),
          v.description('Tracking fields'),
        ),
      ),
      type: v.pipe(
        v.optional(v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(8)]), 2),
        v.description(
          'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
        ),
      ),
    }),
    v.description('Base object for meeting.'),
  ),
  v.metadata({ ref: 'MeetingCreate' }),
)

export type MeetingCreate = v.InferOutput<typeof MeetingCreateSchema>

export const MeetingInfoSchema = v.pipe(
  v.pipe(
    v.object({
      agenda: v.optional(v.pipe(v.string(), v.description('Agenda'))),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time at which this meeting was created.'),
        ),
      ),
      duration: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Meeting duration.')),
      ),
      h323_password: v.optional(
        v.pipe(v.string(), v.description('H.323/SIP room system password')),
      ),
      join_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
          ),
        ),
      ),
      occurrences: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('Duration.')),
                  occurrence_id: v.pipe(
                    v.string(),
                    v.description(
                      'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                    ),
                  ),
                  start_time: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Start time.'),
                  ),
                  status: v.pipe(v.string(), v.description('Occurrence status.')),
                }),
              ),
              v.description(
                'Occurence object. This object is only returned for Recurring Webinars.',
              ),
            ),
          ),
          v.description('Array of occurrence objects.'),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Meeting password. Password may only contain the following characters: `[a-z A-Z 0-9 @ - _ * !]`\n\nIf "Require a password when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the password field will be autogenerated in the response even if it is not provided in the API request. \n\n\n',
          ),
        ),
      ),
      pmi: v.optional(
        v.pipe(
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
            'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
          ),
        ),
      ),
      recurrence: v.optional(
        v.pipe(
          v.object({
            end_date_time: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                ),
              ),
            ),
            end_times: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
              v.description(
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              ),
            ),
            monthly_day: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 1),
              v.description(
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              ),
            ),
            monthly_week: v.optional(
              v.pipe(
                v.union([v.literal(-1), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
                v.description(
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                ),
              ),
            ),
            monthly_week_day: v.optional(
              v.pipe(
                v.union([
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                ]),
                v.description(
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                ),
              ),
            ),
            repeat_interval: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                ),
              ),
            ),
            type: v.pipe(
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
              v.description(
                'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
              ),
            ),
            weekly_days: v.pipe(
              v.optional(v.picklist(['1', '2', '3', '4', '5', '6', '7']), '1'),
              v.description(
                'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
              ),
            ),
          }),
          v.description(
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
          ),
        ),
      ),
      settings: v.optional(
        v.pipe(
          v.object({
            allow_multiple_devices: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                ),
              ),
            ),
            alternative_hosts: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                ),
              ),
            ),
            alternative_hosts_email_notification: v.pipe(
              v.optional(v.boolean(), true),
              v.description(
                'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
              ),
            ),
            approval_type: v.pipe(
              v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
              v.description(
                'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              ),
            ),
            approved_or_denied_countries_or_regions: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    approved_list: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'List of countries/regions from where participants can join this meeting. ',
                      ),
                    ),
                    denied_list: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'List of countries/regions from where participants can not join this meeting. ',
                      ),
                    ),
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                      ),
                    ),
                    method: v.pipe(
                      v.picklist(['approve', 'deny']),
                      v.description(
                        'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Approve or block users from specific regions/countries from joining this meeting. \n',
                ),
              ),
            ),
            audio: v.pipe(
              v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
              v.description(
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
              ),
            ),
            authentication_domains: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                ),
              ),
            ),
            authentication_exception: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      email: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description('Email address of the participant.'),
                      ),
                      name: v.pipe(v.string(), v.description('Name of the participant.')),
                    }),
                  ),
                ),
                v.description(
                  'The participants added here will receive unique meeting invite links and bypass authentication.',
                ),
              ),
            ),
            authentication_name: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                ),
              ),
            ),
            authentication_option: v.optional(
              v.pipe(v.string(), v.description('Meeting authentication option id.')),
            ),
            auto_recording: v.pipe(
              v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
              v.description(
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              ),
            ),
            breakout_room: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                      ),
                    ),
                    rooms: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            name: v.pipe(v.string(), v.description('Name of the breakout room.')),
                            participants: v.pipe(
                              v.array(v.string()),
                              v.description(
                                'Email addresses of the participants who are to be assigned to the breakout room.',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description('Create room(s).'),
                    ),
                  }),
                ),
                v.description(
                  'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                ),
              ),
            ),
            close_registration: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Close registration after event date'),
            ),
            cn_meeting: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Host meeting in China.'),
            ),
            contact_email: v.optional(
              v.pipe(v.string(), v.description('Contact email for registration')),
            ),
            contact_name: v.optional(
              v.pipe(v.string(), v.description('Contact name for registration')),
            ),
            custom_keys: v.optional(
              v.pipe(
                v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        key: v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(64)),
                          v.description('Custom key associated with the user.'),
                        ),
                        value: v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(256)),
                          v.description('Value of the custom key associated with the user.'),
                        ),
                      }),
                    ),
                  ),
                  v.maxLength(10),
                ),
                v.description('Custom keys and values assigned to the meeting.'),
              ),
            ),
            encryption_type: v.optional(
              v.pipe(
                v.picklist(['enhanced_encryption', 'e2ee']),
                v.description(
                  'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                ),
              ),
            ),
            enforce_login: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                ),
              ),
            ),
            enforce_login_domains: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                ),
              ),
            ),
            global_dial_in_countries: v.optional(
              v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
            ),
            global_dial_in_numbers: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      city: v.pipe(
                        v.string(),
                        v.description('City of the number, if any. For example, Chicago.'),
                      ),
                      country: v.pipe(v.string(), v.description('Country code. For example, BR.')),
                      country_name: v.pipe(
                        v.string(),
                        v.description('Full name of country. For example, Brazil.'),
                      ),
                      number: v.pipe(
                        v.string(),
                        v.description('Phone number. For example, +1 2332357613.'),
                      ),
                      type: v.pipe(
                        v.picklist(['toll', 'tollfree']),
                        v.description('Type of number. '),
                      ),
                    }),
                  ),
                ),
                v.description('Global Dial-in Countries/Regions'),
              ),
            ),
            host_video: v.optional(
              v.pipe(v.boolean(), v.description('Start video when the host joins the meeting.')),
            ),
            in_meeting: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Host meeting in India.'),
            ),
            jbh_time: v.optional(
              v.pipe(
                v.union([v.literal(0), v.literal(5), v.literal(10)]),
                v.description(
                  'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                ),
              ),
            ),
            join_before_host: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
              ),
            ),
            language_interpretation: v.optional(
              v.partial(
                v.object({
                  enable: v.boolean(),
                  interpreters: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          email: v.pipe(
                            v.pipe(v.string(), v.email()),
                            v.description('Email address of the interpreter.'),
                          ),
                          languages: v.pipe(
                            v.string(),
                            v.description(
                              'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description('Information associated with the interpreter.'),
                  ),
                }),
              ),
            ),
            meeting_authentication: v.optional(
              v.pipe(
                v.boolean(),
                v.description('`true`- Only authenticated users can join meetings.'),
              ),
            ),
            mute_upon_entry: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Mute participants upon entry.'),
            ),
            participant_video: v.optional(
              v.pipe(v.boolean(), v.description('Start video when participants join the meeting.')),
            ),
            registrants_confirmation_email: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Send confirmation email to registrants upon successful registration.',
                ),
              ),
            ),
            registrants_email_notification: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                ),
              ),
            ),
            registration_type: v.pipe(
              v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
              v.description(
                'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
              ),
            ),
            show_share_button: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                ),
              ),
            ),
            use_pmi: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
              ),
            ),
            waiting_room: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Enable waiting room'),
            ),
            watermark: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Add watermark when viewing a shared screen.'),
            ),
          }),
          v.description('Meeting settings.'),
        ),
      ),
      start_time: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Meeting start date-time in UTC/GMT. Example: "2020-03-31T12:02:00Z"'),
        ),
      ),
      start_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL to start the meeting. This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
          ),
        ),
      ),
      timezone: v.optional(v.pipe(v.string(), v.description('Timezone to format start_time'))),
      topic: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(200)), v.description('Meeting topic')),
      ),
      tracking_fields: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                field: v.pipe(v.string(), v.description('Label of the tracking field.')),
                value: v.pipe(v.string(), v.description('Value for the field.')),
                visible: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users in the meeting options in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
                  ),
                ),
              }),
            ),
          ),
          v.description('Tracking fields'),
        ),
      ),
      type: v.pipe(
        v.optional(v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(8)]), 2),
        v.description('Meeting Type'),
      ),
    }),
    v.description('Meeting object'),
  ),
  v.metadata({ ref: 'MeetingInfo' }),
)

export type MeetingInfo = v.InferOutput<typeof MeetingInfoSchema>

export const MeetingInfoGetSchema = v.pipe(
  v.pipe(
    v.object({
      agenda: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('Meeting description')),
      ),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Time of creation. '),
        ),
      ),
      duration: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Meeting duration.')),
      ),
      encrypted_password: v.optional(
        v.pipe(
          v.string(),
          v.description('Encrypted passcode for third party endpoints (H323/SIP).'),
        ),
      ),
      h323_password: v.optional(
        v.pipe(v.string(), v.description('H.323/SIP room system passcode.')),
      ),
      join_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
          ),
        ),
      ),
      occurrences: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('Duration.')),
                  occurrence_id: v.pipe(
                    v.string(),
                    v.description(
                      'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                    ),
                  ),
                  start_time: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Start time.'),
                  ),
                  status: v.pipe(v.string(), v.description('Occurrence status.')),
                }),
              ),
              v.description(
                'Occurence object. This object is only returned for Recurring Webinars.',
              ),
            ),
          ),
          v.description('Array of occurrence objects.'),
        ),
      ),
      password: v.optional(v.pipe(v.string(), v.description('Meeting passcode.'))),
      pmi: v.optional(
        v.pipe(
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
            'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
          ),
        ),
      ),
      recurrence: v.optional(
        v.pipe(
          v.object({
            end_date_time: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                ),
              ),
            ),
            end_times: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
              v.description(
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              ),
            ),
            monthly_day: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 1),
              v.description(
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              ),
            ),
            monthly_week: v.optional(
              v.pipe(
                v.union([v.literal(-1), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
                v.description(
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                ),
              ),
            ),
            monthly_week_day: v.optional(
              v.pipe(
                v.union([
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                ]),
                v.description(
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                ),
              ),
            ),
            repeat_interval: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                ),
              ),
            ),
            type: v.pipe(
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
              v.description(
                'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
              ),
            ),
            weekly_days: v.pipe(
              v.optional(v.picklist(['1', '2', '3', '4', '5', '6', '7']), '1'),
              v.description(
                'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
              ),
            ),
          }),
          v.description(
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
          ),
        ),
      ),
      settings: v.optional(
        v.pipe(
          v.object({
            allow_multiple_devices: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                ),
              ),
            ),
            alternative_hosts: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                ),
              ),
            ),
            alternative_hosts_email_notification: v.pipe(
              v.optional(v.boolean(), true),
              v.description(
                'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
              ),
            ),
            approval_type: v.pipe(
              v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
              v.description(
                'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              ),
            ),
            approved_or_denied_countries_or_regions: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    approved_list: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'List of countries/regions from where participants can join this meeting. ',
                      ),
                    ),
                    denied_list: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'List of countries/regions from where participants can not join this meeting. ',
                      ),
                    ),
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                      ),
                    ),
                    method: v.pipe(
                      v.picklist(['approve', 'deny']),
                      v.description(
                        'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Approve or block users from specific regions/countries from joining this meeting. \n',
                ),
              ),
            ),
            audio: v.pipe(
              v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
              v.description(
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
              ),
            ),
            authentication_domains: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                ),
              ),
            ),
            authentication_exception: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      email: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description('Email address of the participant.'),
                      ),
                      name: v.pipe(v.string(), v.description('Name of the participant.')),
                    }),
                  ),
                ),
                v.description(
                  'The participants added here will receive unique meeting invite links and bypass authentication.',
                ),
              ),
            ),
            authentication_name: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                ),
              ),
            ),
            authentication_option: v.optional(
              v.pipe(v.string(), v.description('Meeting authentication option id.')),
            ),
            auto_recording: v.pipe(
              v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
              v.description(
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              ),
            ),
            breakout_room: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                      ),
                    ),
                    rooms: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            name: v.pipe(v.string(), v.description('Name of the breakout room.')),
                            participants: v.pipe(
                              v.array(v.string()),
                              v.description(
                                'Email addresses of the participants who are to be assigned to the breakout room.',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description('Create room(s).'),
                    ),
                  }),
                ),
                v.description(
                  'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                ),
              ),
            ),
            close_registration: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Close registration after event date'),
            ),
            cn_meeting: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Host meeting in China.'),
            ),
            contact_email: v.optional(
              v.pipe(v.string(), v.description('Contact email for registration')),
            ),
            contact_name: v.optional(
              v.pipe(v.string(), v.description('Contact name for registration')),
            ),
            custom_keys: v.optional(
              v.pipe(
                v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        key: v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(64)),
                          v.description('Custom key associated with the user.'),
                        ),
                        value: v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(256)),
                          v.description('Value of the custom key associated with the user.'),
                        ),
                      }),
                    ),
                  ),
                  v.maxLength(10),
                ),
                v.description('Custom keys and values assigned to the meeting.'),
              ),
            ),
            encryption_type: v.optional(
              v.pipe(
                v.picklist(['enhanced_encryption', 'e2ee']),
                v.description(
                  'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                ),
              ),
            ),
            enforce_login: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                ),
              ),
            ),
            enforce_login_domains: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                ),
              ),
            ),
            global_dial_in_countries: v.optional(
              v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
            ),
            global_dial_in_numbers: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      city: v.pipe(
                        v.string(),
                        v.description('City of the number, if any. For example, Chicago.'),
                      ),
                      country: v.pipe(v.string(), v.description('Country code. For example, BR.')),
                      country_name: v.pipe(
                        v.string(),
                        v.description('Full name of country. For example, Brazil.'),
                      ),
                      number: v.pipe(
                        v.string(),
                        v.description('Phone number. For example, +1 2332357613.'),
                      ),
                      type: v.pipe(
                        v.picklist(['toll', 'tollfree']),
                        v.description('Type of number. '),
                      ),
                    }),
                  ),
                ),
                v.description('Global Dial-in Countries/Regions'),
              ),
            ),
            host_video: v.optional(
              v.pipe(v.boolean(), v.description('Start video when the host joins the meeting.')),
            ),
            in_meeting: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Host meeting in India.'),
            ),
            jbh_time: v.optional(
              v.pipe(
                v.union([v.literal(0), v.literal(5), v.literal(10)]),
                v.description(
                  'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                ),
              ),
            ),
            join_before_host: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
              ),
            ),
            language_interpretation: v.optional(
              v.partial(
                v.object({
                  enable: v.boolean(),
                  interpreters: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          email: v.pipe(
                            v.pipe(v.string(), v.email()),
                            v.description('Email address of the interpreter.'),
                          ),
                          languages: v.pipe(
                            v.string(),
                            v.description(
                              'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description('Information associated with the interpreter.'),
                  ),
                }),
              ),
            ),
            meeting_authentication: v.optional(
              v.pipe(
                v.boolean(),
                v.description('`true`- Only authenticated users can join meetings.'),
              ),
            ),
            mute_upon_entry: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Mute participants upon entry.'),
            ),
            participant_video: v.optional(
              v.pipe(v.boolean(), v.description('Start video when participants join the meeting.')),
            ),
            registrants_confirmation_email: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Send confirmation email to registrants upon successful registration.',
                ),
              ),
            ),
            registrants_email_notification: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                ),
              ),
            ),
            registration_type: v.pipe(
              v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
              v.description(
                'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
              ),
            ),
            show_share_button: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                ),
              ),
            ),
            use_pmi: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
              ),
            ),
            waiting_room: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Enable waiting room'),
            ),
            watermark: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Add watermark when viewing a shared screen.'),
            ),
          }),
          v.description('Meeting settings.'),
        ),
      ),
      start_time: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Meeting start time in GMT/UTC. Start time will not be returned if the meeting is an **instant** meeting. \n',
          ),
        ),
      ),
      start_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '<br><aside>The <code>start_url</code> of a Meeting is a URL using which a host or an alternative host can start the Meeting. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the updated value for the <code>start_url</code> field programmatically (after the expiry time), you must call the [Retrieve a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting) and refer to the value of the <code>start_url</code> field in the response.</aside><br>This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
          ),
        ),
      ),
      status: v.optional(
        v.pipe(v.picklist(['waiting', 'started']), v.description('Meeting status')),
      ),
      timezone: v.optional(
        v.pipe(v.string(), v.description('Timezone to format the meeting start time on the .')),
      ),
      topic: v.optional(v.pipe(v.string(), v.description('Meeting topic.'))),
      tracking_fields: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                field: v.pipe(v.string(), v.description('Label of the tracking field.')),
                value: v.pipe(v.string(), v.description('Value for the field.')),
                visible: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users when they look at the meeting details in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
                  ),
                ),
              }),
            ),
          ),
          v.description('Tracking fields'),
        ),
      ),
      type: v.pipe(
        v.optional(v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(8)]), 2),
        v.description(
          'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`4` - PMI Meeting<br>\n`8` - Recurring meeting with a fixed time.',
        ),
      ),
    }),
    v.description('Meeting object.'),
  ),
  v.metadata({ ref: 'MeetingInfoGet' }),
)

export type MeetingInfoGet = v.InferOutput<typeof MeetingInfoGetSchema>

export const MeetingInstancesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        meetings: v.pipe(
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
                  v.description('Start time'),
                ),
                uuid: v.pipe(
                  v.string(),
                  v.description(
                    "Meeting UUID. Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n\n",
                  ),
                ),
              }),
            ),
          ),
          v.description('List of ended meeting instances.'),
        ),
      }),
    ),
    v.description('List of Meetings'),
  ),
  v.metadata({ ref: 'MeetingInstances' }),
)

export type MeetingInstances = v.InferOutput<typeof MeetingInstancesSchema>

export const MeetingInvitationSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ invitation: v.pipe(v.string(), v.description('Meeting invitation.')) })),
    v.description('Meeting invitation details.'),
  ),
  v.metadata({ ref: 'MeetingInvitation' }),
)

export type MeetingInvitation = v.InferOutput<typeof MeetingInvitationSchema>

export const MeetingListSchema = v.pipe(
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
              v.description('The total number of all the records available across pages.'),
            ),
          ),
        }),
        v.description('Pagination Object.'),
      ),
      v.partial(
        v.object({
          meetings: v.pipe(
            v.array(
              v.partial(
                v.object({
                  agenda: v.pipe(
                    v.string(),
                    v.description(
                      'Meeting description. The length of agenda gets truncated to 250 characters when you list all meetings for a user. To view the complete agenda of a meeting, retrieve details for a single meeting [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting).',
                    ),
                  ),
                  created_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Time of creation. '),
                  ),
                  duration: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Meeting duration.'),
                  ),
                  host_id: v.pipe(
                    v.string(),
                    v.description('ID of the user who is set as the host of the meeting.'),
                  ),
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
                      'Meeting ID - also known as the meeting number in double (int64) format.',
                    ),
                  ),
                  join_url: v.pipe(v.string(), v.description('Join URL.')),
                  start_time: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Meeting start time.'),
                  ),
                  timezone: v.pipe(
                    v.string(),
                    v.description('Timezone to format the meeting start time. '),
                  ),
                  topic: v.pipe(v.string(), v.description('Meeting topic.')),
                  type: v.pipe(
                    v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(8)]),
                    v.description(
                      'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                    ),
                  ),
                  uuid: v.pipe(
                    v.string(),
                    v.description(
                      'Unique Meeting ID. Each meeting instance will generate its own Meeting UUID.',
                    ),
                  ),
                }),
              ),
            ),
            v.description('List of Meeting objects.'),
          ),
        }),
      ),
    ]),
    v.description('List of meetings.'),
  ),
  v.metadata({ ref: 'MeetingList' }),
)

export type MeetingList = v.InferOutput<typeof MeetingListSchema>

export const MeetingLiveStreamSchema = v.pipe(
  v.pipe(
    v.object({
      page_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url(), v.maxCodePoints(1024)),
          v.description('The livestream page URL.'),
        ),
      ),
      stream_key: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(512)),
        v.description('Stream name and key.'),
      ),
      stream_url: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Streaming URL.'),
      ),
    }),
    v.description('Meeting live stream.'),
  ),
  v.metadata({ ref: 'MeetingLiveStream' }),
)

export type MeetingLiveStream = v.InferOutput<typeof MeetingLiveStreamSchema>

export const MeetingLiveStreamStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        action: v.pipe(
          v.picklist(['start', 'stop']),
          v.description(
            'Update the status of a livestream.\n\nThe value can be one of the following:<br>\n`start`: Start a live stream. <br>\n`stop`: Stop an ongoing live stream.',
          ),
        ),
        settings: v.pipe(
          v.partial(
            v.object({
              active_speaker_name: v.pipe(
                v.boolean(),
                v.description('Display the name of the active speaker during a live stream.'),
              ),
              display_name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('Display name of the live stream.'),
              ),
            }),
          ),
          v.description(
            'Update the settings of a live streaming session. The settings can only be updated for a live stream that has been stopped. You can not update the settings of an ongoing live stream.',
          ),
        ),
      }),
    ),
    v.description('Meeting live stream status.'),
  ),
  v.metadata({ ref: 'MeetingLiveStreamStatus' }),
)

export type MeetingLiveStreamStatus = v.InferOutput<typeof MeetingLiveStreamStatusSchema>

export const MeetingMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        custom_keys: v.pipe(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  key: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(64)),
                    v.description('Custom key associated with the meetinh.'),
                  ),
                  value: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description('Value of the custom key associated with the meeting.'),
                  ),
                }),
              ),
            ),
            v.maxLength(10),
          ),
          v.description('Custom keys and values assigned to the meeting.'),
        ),
        dept: v.pipe(v.string(), v.description('Department of the host.')),
        duration: v.pipe(v.string(), v.description('Meeting duration.')),
        email: v.pipe(v.string(), v.description('Email address of the host.')),
        end_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Meeting end time.'),
        ),
        has_3rd_party_audio: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
          ),
        ),
        has_pstn: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not the PSTN was used in the meeting.'),
        ),
        has_recording: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not the recording feature was used in the meeting. '),
        ),
        has_screen_share: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not screenshare feature was used in the meeting.'),
        ),
        has_sip: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not someone joined the meeting using SIP.'),
        ),
        has_video: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not video was used in the meeting.'),
        ),
        has_voip: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not VoIP was used in the meeting.'),
        ),
        host: v.pipe(v.string(), v.description('Host display name.')),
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
            '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
          ),
        ),
        in_room_participants: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of Zoom Room participants in the meeting.'),
        ),
        participants: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Meeting participant count.'),
        ),
        start_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Meeting start time.'),
        ),
        topic: v.pipe(v.string(), v.description('Meeting topic.')),
        user_type: v.pipe(v.string(), v.description('License type of the user.')),
        uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
          ),
        ),
      }),
    ),
    v.description('Meeting metric details.'),
  ),
  v.metadata({ ref: 'MeetingMetric' }),
)

export type MeetingMetric = v.InferOutput<typeof MeetingMetricSchema>

export const MeetingRecordingRegistrantListSchema = v.pipe(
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
                v.description('The total number of all the records available across pages.'),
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
                  v.partial(v.object({ id: v.string() })),
                  v.pipe(
                    v.pipe(
                      v.object({
                        address: v.optional(
                          v.pipe(v.string(), v.description("Registrant's address.")),
                        ),
                        city: v.optional(v.pipe(v.string(), v.description("Registrant's city."))),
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
                                v.partial(v.object({ title: v.string(), value: v.string() })),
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
                          v.pipe(v.string(), v.description("Registrant's job title.")),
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
                          v.pipe(v.string(), v.description("Registrant's Organization.")),
                        ),
                        phone: v.optional(
                          v.pipe(v.string(), v.description("Registrant's Phone number.")),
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
                          v.pipe(v.string(), v.description("Registrant's State/Province.")),
                        ),
                        zip: v.optional(
                          v.pipe(v.string(), v.description("Registrant's Zip/Postal Code.")),
                        ),
                      }),
                      v.description('Registrant base object.'),
                    ),
                    v.description(' Registrant.'),
                  ),
                ]),
              ),
              v.description('List of Registrant objects'),
            ),
          }),
        ),
      ]),
      v.description('List of Recording Registration'),
    ),
    v.description('List of meeting recording registrant'),
  ),
  v.metadata({ ref: 'MeetingRecordingRegistrantList' }),
)

export type MeetingRecordingRegistrantList = v.InferOutput<
  typeof MeetingRecordingRegistrantListSchema
>

export const MeetingRegistrantSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.object({
        address: v.optional(v.pipe(v.string(), v.description("Registrant's address."))),
        city: v.optional(v.pipe(v.string(), v.description("Registrant's city."))),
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
                v.partial(v.object({ title: v.string(), value: v.string() })),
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
        industry: v.optional(v.pipe(v.string(), v.description("Registrant's Industry."))),
        job_title: v.optional(v.pipe(v.string(), v.description("Registrant's job title."))),
        last_name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description("Registrant's last name.")),
        ),
        no_of_employees: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
            ),
          ),
        ),
        org: v.optional(v.pipe(v.string(), v.description("Registrant's Organization."))),
        phone: v.optional(v.pipe(v.string(), v.description("Registrant's Phone number."))),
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
        state: v.optional(v.pipe(v.string(), v.description("Registrant's State/Province."))),
        zip: v.optional(v.pipe(v.string(), v.description("Registrant's Zip/Postal Code."))),
      }),
      v.description('Registrant base object.'),
    ),
    v.description(' Registrant.'),
  ),
  v.metadata({ ref: 'MeetingRegistrant' }),
)

export type MeetingRegistrant = v.InferOutput<typeof MeetingRegistrantSchema>

export const MeetingRegistrantListSchema = v.pipe(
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
                v.description('The total number of all the records available across pages.'),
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
                  v.partial(v.object({ id: v.pipe(v.string(), v.description('Registrant ID.')) })),
                  v.pipe(
                    v.pipe(
                      v.object({
                        address: v.optional(
                          v.pipe(v.string(), v.description("Registrant's address.")),
                        ),
                        city: v.optional(v.pipe(v.string(), v.description("Registrant's city."))),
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
                                v.partial(v.object({ title: v.string(), value: v.string() })),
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
                          v.pipe(v.string(), v.description("Registrant's job title.")),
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
                          v.pipe(v.string(), v.description("Registrant's Organization.")),
                        ),
                        phone: v.optional(
                          v.pipe(v.string(), v.description("Registrant's Phone number.")),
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
                          v.pipe(v.string(), v.description("Registrant's State/Province.")),
                        ),
                        zip: v.optional(
                          v.pipe(v.string(), v.description("Registrant's Zip/Postal Code.")),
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
  v.metadata({ ref: 'MeetingRegistrantList' }),
)

export type MeetingRegistrantList = v.InferOutput<typeof MeetingRegistrantListSchema>

export const MeetingRegistrantQuestionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        custom_questions: v.pipe(
          v.array(
            v.partial(
              v.object({
                answers: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
                  ),
                ),
                required: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether or not the custom question is required to be answered by participants or not.',
                  ),
                ),
                title: v.pipe(v.string(), v.description('Title of the custom question.')),
                type: v.pipe(
                  v.picklist(['short', 'single']),
                  v.description('Type of the question being asked.'),
                ),
              }),
            ),
          ),
          v.description('Array of Registrant Custom Questions'),
        ),
        questions: v.pipe(
          v.array(
            v.partial(
              v.object({
                field_name: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description('Field name of the question.'),
                ),
                required: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether or not the displayed fields are required to be filled out by registrants.',
                  ),
                ),
              }),
            ),
          ),
          v.description('Array of Registrant Questions'),
        ),
      }),
    ),
    v.description('Meeting Registrant Questions'),
  ),
  v.metadata({ ref: 'MeetingRegistrantQuestions' }),
)

export type MeetingRegistrantQuestions = v.InferOutput<typeof MeetingRegistrantQuestionsSchema>

export const MeetingSecuritySettingsSchema = v.pipe(
  v.partial(
    v.object({
      meeting_security: v.partial(
        v.object({
          auto_security: v.pipe(
            v.boolean(),
            v.description(
              '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
            ),
          ),
          embed_password_in_join_link: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
            ),
          ),
          encryption_type: v.pipe(
            v.picklist(['enhanced_encryption', 'e2ee']),
            v.description(
              'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
            ),
          ),
          end_to_end_encrypted_meetings: v.pipe(
            v.boolean(),
            v.description(
              'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
            ),
          ),
          meeting_password: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
            ),
          ),
          meeting_password_requirement: v.pipe(
            v.partial(
              v.object({
                consecutive_characters_length: v.union([
                  v.literal(0),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                  v.literal(8),
                ]),
                have_letter: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                  ),
                ),
                have_number: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                  ),
                ),
                have_special_character: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                  ),
                ),
                have_upper_and_lower_characters: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                  ),
                ),
                length: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The minimum length that the meeting/webinar passcode needs to have.',
                  ),
                ),
                only_allow_numeric: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, the passcode must only contain numbers and no other characters.',
                  ),
                ),
                weak_enhance_detection: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, users will be informed if the provided passcode is weak.',
                  ),
                ),
              }),
            ),
            v.description(
              'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
            ),
          ),
          phone_password: v.pipe(
            v.boolean(),
            v.description(
              'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
            ),
          ),
          pmi_password: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
            ),
          ),
          require_password_for_scheduled_meeting: v.pipe(
            v.boolean(),
            v.description('Require a passcode for meetings which have already been scheduled.\n'),
          ),
          require_password_for_scheduled_webinar: v.pipe(
            v.boolean(),
            v.description('Require a passcode for webinars which have already been scheduled.\n'),
          ),
          waiting_room: v.pipe(
            v.boolean(),
            v.description(
              'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
            ),
          ),
          waiting_room_settings: v.pipe(
            v.partial(
              v.object({
                participants_to_place_in_waiting_room: v.pipe(
                  v.union([v.literal(0), v.literal(1), v.literal(2)]),
                  v.description(
                    '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                  ),
                ),
                users_who_can_admit_participants_from_waiting_room: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                  ),
                ),
                whitelisted_domains_for_waiting_room: v.pipe(
                  v.string(),
                  v.description(
                    'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                  ),
                ),
              }),
            ),
            v.description('Specify the settings to be applied if waiting room is enabled.'),
          ),
          webinar_password: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
            ),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'MeetingSecuritySettings' }),
)

export type MeetingSecuritySettings = v.InferOutput<typeof MeetingSecuritySettingsSchema>

export const MeetingSettingsSchema = v.pipe(
  v.pipe(
    v.object({
      allow_multiple_devices: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
          ),
        ),
      ),
      alternative_hosts: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
          ),
        ),
      ),
      alternative_hosts_email_notification: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
        ),
      ),
      approval_type: v.pipe(
        v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
        v.description(
          'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
        ),
      ),
      approved_or_denied_countries_or_regions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              approved_list: v.pipe(
                v.array(v.string()),
                v.description(
                  'List of countries/regions from where participants can join this meeting. ',
                ),
              ),
              denied_list: v.pipe(
                v.array(v.string()),
                v.description(
                  'List of countries/regions from where participants can not join this meeting. ',
                ),
              ),
              enable: v.pipe(
                v.boolean(),
                v.description(
                  '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                ),
              ),
              method: v.pipe(
                v.picklist(['approve', 'deny']),
                v.description(
                  'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                ),
              ),
            }),
          ),
          v.description(
            'Approve or block users from specific regions/countries from joining this meeting. \n',
          ),
        ),
      ),
      audio: v.pipe(
        v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
        v.description(
          'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
        ),
      ),
      authentication_domains: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
          ),
        ),
      ),
      authentication_exception: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('Email address of the participant.'),
                ),
                name: v.pipe(v.string(), v.description('Name of the participant.')),
              }),
            ),
          ),
          v.description(
            'The participants added here will receive unique meeting invite links and bypass authentication.',
          ),
        ),
      ),
      authentication_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
          ),
        ),
      ),
      authentication_option: v.optional(
        v.pipe(v.string(), v.description('Meeting authentication option id.')),
      ),
      auto_recording: v.pipe(
        v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
        v.description(
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
        ),
      ),
      breakout_room: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enable: v.pipe(
                v.boolean(),
                v.description(
                  'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                ),
              ),
              rooms: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      name: v.pipe(v.string(), v.description('Name of the breakout room.')),
                      participants: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'Email addresses of the participants who are to be assigned to the breakout room.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Create room(s).'),
              ),
            }),
          ),
          v.description(
            'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
          ),
        ),
      ),
      close_registration: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Close registration after event date'),
      ),
      cn_meeting: v.pipe(v.optional(v.boolean(), false), v.description('Host meeting in China.')),
      contact_email: v.optional(
        v.pipe(v.string(), v.description('Contact email for registration')),
      ),
      contact_name: v.optional(v.pipe(v.string(), v.description('Contact name for registration'))),
      custom_keys: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  key: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(64)),
                    v.description('Custom key associated with the user.'),
                  ),
                  value: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description('Value of the custom key associated with the user.'),
                  ),
                }),
              ),
            ),
            v.maxLength(10),
          ),
          v.description('Custom keys and values assigned to the meeting.'),
        ),
      ),
      encryption_type: v.optional(
        v.pipe(
          v.picklist(['enhanced_encryption', 'e2ee']),
          v.description(
            'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
          ),
        ),
      ),
      enforce_login: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
          ),
        ),
      ),
      enforce_login_domains: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
          ),
        ),
      ),
      global_dial_in_countries: v.optional(
        v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
      ),
      global_dial_in_numbers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                city: v.pipe(
                  v.string(),
                  v.description('City of the number, if any. For example, Chicago.'),
                ),
                country: v.pipe(v.string(), v.description('Country code. For example, BR.')),
                country_name: v.pipe(
                  v.string(),
                  v.description('Full name of country. For example, Brazil.'),
                ),
                number: v.pipe(
                  v.string(),
                  v.description('Phone number. For example, +1 2332357613.'),
                ),
                type: v.pipe(v.picklist(['toll', 'tollfree']), v.description('Type of number. ')),
              }),
            ),
          ),
          v.description('Global Dial-in Countries/Regions'),
        ),
      ),
      host_video: v.optional(
        v.pipe(v.boolean(), v.description('Start video when the host joins the meeting.')),
      ),
      in_meeting: v.pipe(v.optional(v.boolean(), false), v.description('Host meeting in India.')),
      jbh_time: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(5), v.literal(10)]),
          v.description(
            'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
          ),
        ),
      ),
      join_before_host: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
        ),
      ),
      language_interpretation: v.optional(
        v.partial(
          v.object({
            enable: v.boolean(),
            interpreters: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    email: v.pipe(
                      v.pipe(v.string(), v.email()),
                      v.description('Email address of the interpreter.'),
                    ),
                    languages: v.pipe(
                      v.string(),
                      v.description(
                        'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('Information associated with the interpreter.'),
            ),
          }),
        ),
      ),
      meeting_authentication: v.optional(
        v.pipe(v.boolean(), v.description('`true`- Only authenticated users can join meetings.')),
      ),
      mute_upon_entry: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Mute participants upon entry.'),
      ),
      participant_video: v.optional(
        v.pipe(v.boolean(), v.description('Start video when participants join the meeting.')),
      ),
      registrants_confirmation_email: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Send confirmation email to registrants upon successful registration.'),
        ),
      ),
      registrants_email_notification: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
          ),
        ),
      ),
      registration_type: v.pipe(
        v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
        v.description(
          'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
        ),
      ),
      show_share_button: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
          ),
        ),
      ),
      use_pmi: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
        ),
      ),
      waiting_room: v.pipe(v.optional(v.boolean(), false), v.description('Enable waiting room')),
      watermark: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Add watermark when viewing a shared screen.'),
      ),
    }),
    v.description('Meeting settings.'),
  ),
  v.metadata({ ref: 'MeetingSettings' }),
)

export type MeetingSettings = v.InferOutput<typeof MeetingSettingsSchema>

export const MeetingUpdateSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.object({
        agenda: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('Meeting description.')),
        ),
        duration: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Meeting duration (minutes). Used for scheduled meetings only.'),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(10)),
            v.description(
              'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
            ),
          ),
        ),
        recurrence: v.optional(
          v.pipe(
            v.object({
              end_date_time: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                  ),
                ),
              ),
              end_times: v.pipe(
                v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
                v.description(
                  'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                ),
              ),
              monthly_day: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 1),
                v.description(
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                ),
              ),
              monthly_week: v.optional(
                v.pipe(
                  v.union([v.literal(-1), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
                  v.description(
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                  ),
                ),
              ),
              monthly_week_day: v.optional(
                v.pipe(
                  v.union([
                    v.literal(1),
                    v.literal(2),
                    v.literal(3),
                    v.literal(4),
                    v.literal(5),
                    v.literal(6),
                    v.literal(7),
                  ]),
                  v.description(
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                  ),
                ),
              ),
              repeat_interval: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                  ),
                ),
              ),
              type: v.pipe(
                v.union([v.literal(1), v.literal(2), v.literal(3)]),
                v.description(
                  'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                ),
              ),
              weekly_days: v.pipe(
                v.optional(v.picklist(['1', '2', '3', '4', '5', '6', '7']), '1'),
                v.description(
                  'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                ),
              ),
            }),
            v.description(
              'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
            ),
          ),
        ),
        settings: v.optional(
          v.intersect([
            v.pipe(
              v.object({
                allow_multiple_devices: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                    ),
                  ),
                ),
                alternative_hosts: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                    ),
                  ),
                ),
                alternative_hosts_email_notification: v.pipe(
                  v.optional(v.boolean(), true),
                  v.description(
                    'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                  ),
                ),
                approval_type: v.pipe(
                  v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
                  v.description(
                    'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                  ),
                ),
                approved_or_denied_countries_or_regions: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        approved_list: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'List of countries/regions from where participants can join this meeting. ',
                          ),
                        ),
                        denied_list: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'List of countries/regions from where participants can not join this meeting. ',
                          ),
                        ),
                        enable: v.pipe(
                          v.boolean(),
                          v.description(
                            '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                          ),
                        ),
                        method: v.pipe(
                          v.picklist(['approve', 'deny']),
                          v.description(
                            'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Approve or block users from specific regions/countries from joining this meeting. \n',
                    ),
                  ),
                ),
                audio: v.pipe(
                  v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
                  v.description(
                    'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                  ),
                ),
                authentication_domains: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                    ),
                  ),
                ),
                authentication_exception: v.optional(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          email: v.pipe(
                            v.pipe(v.string(), v.email()),
                            v.description('Email address of the participant.'),
                          ),
                          name: v.pipe(v.string(), v.description('Name of the participant.')),
                        }),
                      ),
                    ),
                    v.description(
                      'The participants added here will receive unique meeting invite links and bypass authentication.',
                    ),
                  ),
                ),
                authentication_name: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                    ),
                  ),
                ),
                authentication_option: v.optional(
                  v.pipe(v.string(), v.description('Meeting authentication option id.')),
                ),
                auto_recording: v.pipe(
                  v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
                  v.description(
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                  ),
                ),
                breakout_room: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description(
                            'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                          ),
                        ),
                        rooms: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                name: v.pipe(
                                  v.string(),
                                  v.description('Name of the breakout room.'),
                                ),
                                participants: v.pipe(
                                  v.array(v.string()),
                                  v.description(
                                    'Email addresses of the participants who are to be assigned to the breakout room.',
                                  ),
                                ),
                              }),
                            ),
                          ),
                          v.description('Create room(s).'),
                        ),
                      }),
                    ),
                    v.description(
                      'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                    ),
                  ),
                ),
                close_registration: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Close registration after event date'),
                ),
                cn_meeting: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Host meeting in China.'),
                ),
                contact_email: v.optional(
                  v.pipe(v.string(), v.description('Contact email for registration')),
                ),
                contact_name: v.optional(
                  v.pipe(v.string(), v.description('Contact name for registration')),
                ),
                custom_keys: v.optional(
                  v.pipe(
                    v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            key: v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(64)),
                              v.description('Custom key associated with the user.'),
                            ),
                            value: v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(256)),
                              v.description('Value of the custom key associated with the user.'),
                            ),
                          }),
                        ),
                      ),
                      v.maxLength(10),
                    ),
                    v.description('Custom keys and values assigned to the meeting.'),
                  ),
                ),
                encryption_type: v.optional(
                  v.pipe(
                    v.picklist(['enhanced_encryption', 'e2ee']),
                    v.description(
                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                    ),
                  ),
                ),
                enforce_login: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                    ),
                  ),
                ),
                enforce_login_domains: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                    ),
                  ),
                ),
                global_dial_in_countries: v.optional(
                  v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
                ),
                global_dial_in_numbers: v.optional(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          city: v.pipe(
                            v.string(),
                            v.description('City of the number, if any. For example, Chicago.'),
                          ),
                          country: v.pipe(
                            v.string(),
                            v.description('Country code. For example, BR.'),
                          ),
                          country_name: v.pipe(
                            v.string(),
                            v.description('Full name of country. For example, Brazil.'),
                          ),
                          number: v.pipe(
                            v.string(),
                            v.description('Phone number. For example, +1 2332357613.'),
                          ),
                          type: v.pipe(
                            v.picklist(['toll', 'tollfree']),
                            v.description('Type of number. '),
                          ),
                        }),
                      ),
                    ),
                    v.description('Global Dial-in Countries/Regions'),
                  ),
                ),
                host_video: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Start video when the host joins the meeting.'),
                  ),
                ),
                in_meeting: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Host meeting in India.'),
                ),
                jbh_time: v.optional(
                  v.pipe(
                    v.union([v.literal(0), v.literal(5), v.literal(10)]),
                    v.description(
                      'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                    ),
                  ),
                ),
                join_before_host: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                  ),
                ),
                language_interpretation: v.optional(
                  v.partial(
                    v.object({
                      enable: v.boolean(),
                      interpreters: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              email: v.pipe(
                                v.pipe(v.string(), v.email()),
                                v.description('Email address of the interpreter.'),
                              ),
                              languages: v.pipe(
                                v.string(),
                                v.description(
                                  'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.description('Information associated with the interpreter.'),
                      ),
                    }),
                  ),
                ),
                meeting_authentication: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('`true`- Only authenticated users can join meetings.'),
                  ),
                ),
                mute_upon_entry: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Mute participants upon entry.'),
                ),
                participant_video: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Start video when participants join the meeting.'),
                  ),
                ),
                registrants_confirmation_email: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Send confirmation email to registrants upon successful registration.',
                    ),
                  ),
                ),
                registrants_email_notification: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                    ),
                  ),
                ),
                registration_type: v.pipe(
                  v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
                  v.description(
                    'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                  ),
                ),
                show_share_button: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                    ),
                  ),
                ),
                use_pmi: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                  ),
                ),
                waiting_room: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Enable waiting room'),
                ),
                watermark: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Add watermark when viewing a shared screen.'),
                ),
              }),
              v.description('Meeting settings.'),
            ),
            v.partial(
              v.object({
                registrants_confirmation_email: v.pipe(
                  v.boolean(),
                  v.description('Send confirmation Email to Registrants'),
                ),
              }),
            ),
          ]),
        ),
        start_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
            ),
          ),
        ),
        template_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
            ),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
            ),
          ),
        ),
        topic: v.optional(v.pipe(v.string(), v.description('Meeting topic.'))),
        tracking_fields: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  field: v.pipe(v.string(), v.description('Tracking fields type')),
                  value: v.pipe(v.string(), v.description('Tracking fields value')),
                }),
              ),
            ),
            v.description('Tracking fields'),
          ),
        ),
        type: v.pipe(
          v.optional(v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(8)]), 2),
          v.description(
            'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
          ),
        ),
      }),
      v.description('Base object for sessions.'),
    ),
    v.description('Meeting object'),
  ),
  v.metadata({ ref: 'MeetingUpdate' }),
)

export type MeetingUpdate = v.InferOutput<typeof MeetingUpdateSchema>

export const OccurrenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('Duration.')),
        occurrence_id: v.pipe(
          v.string(),
          v.description(
            'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
          ),
        ),
        start_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Start time.'),
        ),
        status: v.pipe(v.string(), v.description('Occurrence status.')),
      }),
    ),
    v.description('Occurence object. This object is only returned for Recurring Webinars.'),
  ),
  v.metadata({ ref: 'Occurrence' }),
)

export type Occurrence = v.InferOutput<typeof OccurrenceSchema>

export const OccurrencesSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('Duration.')),
            occurrence_id: v.pipe(
              v.string(),
              v.description(
                'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
              ),
            ),
            start_time: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Start time.'),
            ),
            status: v.pipe(v.string(), v.description('Occurrence status.')),
          }),
        ),
        v.description('Occurence object. This object is only returned for Recurring Webinars.'),
      ),
    ),
    v.description('Array of occurrence objects.'),
  ),
  v.metadata({ ref: 'Occurrences' }),
)

export type Occurrences = v.InferOutput<typeof OccurrencesSchema>

export const PACSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conference_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Conference ID.')),
        dedicated_dial_in_number: v.pipe(
          v.array(
            v.partial(
              v.object({
                country: v.pipe(v.string(), v.description('Country code.')),
                number: v.pipe(
                  v.string(),
                  v.description('Dial-in number: length is less than 16.'),
                ),
              }),
            ),
          ),
          v.description('List of dedicated dial-in numbers.'),
        ),
        global_dial_in_numbers: v.pipe(
          v.array(
            v.partial(
              v.object({
                country: v.pipe(v.string(), v.description('Country code.')),
                number: v.pipe(
                  v.string(),
                  v.description('Dial-in number: length is less than 16.'),
                ),
              }),
            ),
          ),
          v.description('List of global dial-in numbers.'),
        ),
        listen_only_password: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(6)),
          v.description('Listen-Only passcode: numeric value - length is less than 6.'),
        ),
        participant_password: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(6)),
          v.description('Participant passcode: numeric value - length is less than 6.'),
        ),
      }),
    ),
    v.description('List of PAC accounts.'),
  ),
  v.metadata({ ref: 'PAC' }),
)

export type PAC = v.InferOutput<typeof PACSchema>

export const PaginationSchema = v.pipe(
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
          v.description('The total number of all the records available across pages.'),
        ),
      ),
    }),
    v.description('Pagination Object.'),
  ),
  v.metadata({ ref: 'Pagination' }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const PaginationTokenSchema = v.pipe(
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
      page_size: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        v.description('The number of records returned within a single API call.'),
      ),
      total_records: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of all records available across pages.'),
        ),
      ),
    }),
    v.description('Pagination object.'),
  ),
  v.metadata({ ref: 'PaginationToken' }),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const PaginationToken4IMChatSchema = v.pipe(
  v.pipe(
    v.object({
      next_page_token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
          ),
        ),
      ),
      page_size: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        v.description('The amount of records returns within a single API call. '),
      ),
    }),
    v.description('Pagination object.'),
  ),
  v.metadata({ ref: 'PaginationToken4IMChat' }),
)

export type PaginationToken4IMChat = v.InferOutput<typeof PaginationToken4IMChatSchema>

export const PaginationToken4QosSchema = v.pipe(
  v.pipe(
    v.object({
      next_page_token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
          ),
        ),
      ),
      page_count: v.optional(
        v.pipe(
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
          v.description('The number of pages returned for the request made.'),
        ),
      ),
      page_size: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.maxValue(10)), 1),
        v.description('The number of items per page.'),
      ),
      total_records: v.optional(
        v.pipe(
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
          v.description('The number of all records available across pages.'),
        ),
      ),
    }),
    v.description('Pagination object.'),
  ),
  v.metadata({ ref: 'PaginationToken4Qos' }),
)

export type PaginationToken4Qos = v.InferOutput<typeof PaginationToken4QosSchema>

export const PanelistSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(v.pipe(v.string(), v.email()), v.description("Panelist's email.")),
        name: v.pipe(v.string(), v.description("Panelist's full name.")),
      }),
    ),
    v.description('Panelist base object.'),
  ),
  v.metadata({ ref: 'Panelist' }),
)

export type Panelist = v.InferOutput<typeof PanelistSchema>

export const PanelistListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        panelists: v.pipe(
          v.array(
            v.intersect([
              v.partial(v.object({ id: v.pipe(v.string(), v.description("Panelist's ID.")) })),
              v.pipe(
                v.partial(
                  v.object({
                    email: v.pipe(
                      v.pipe(v.string(), v.email()),
                      v.description("Panelist's email."),
                    ),
                    name: v.pipe(v.string(), v.description("Panelist's full name.")),
                  }),
                ),
                v.description('Panelist base object.'),
              ),
              v.partial(v.object({ join_url: v.pipe(v.string(), v.description('Join URL.')) })),
            ]),
          ),
          v.description('List of panelist objects.'),
        ),
        total_records: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total records.')),
      }),
    ),
    v.description('List of panelists.'),
  ),
  v.metadata({ ref: 'PanelistList' }),
)

export type PanelistList = v.InferOutput<typeof PanelistListSchema>

export const PhonePlanSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        plan_base: v.pipe(
          v.partial(
            v.object({
              callout_countries: v.pipe(
                v.string(),
                v.description(
                  'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                ),
              ),
              type: v.pipe(
                v.string(),
                v.description(
                  'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                ),
              ),
            }),
          ),
          v.description('Additional phone base plans.'),
        ),
        plan_calling: v.pipe(
          v.array(
            v.partial(
              v.object({
                hosts: v.pipe(v.number(), v.integer()),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                  ),
                ),
              }),
            ),
          ),
          v.description('Additional phone calling plans.'),
        ),
        plan_number: v.pipe(
          v.array(
            v.partial(
              v.object({
                hosts: v.pipe(v.number(), v.integer()),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                  ),
                ),
              }),
            ),
          ),
          v.description('Additional phone number plans.'),
        ),
      }),
    ),
    v.description('Phone Plan Object'),
  ),
  v.metadata({ ref: 'PhonePlan' }),
)

export type PhonePlan = v.InferOutput<typeof PhonePlanSchema>

export const PollSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        questions: v.pipe(
          v.array(
            v.partial(
              v.object({
                answers: v.pipe(v.array(v.string()), v.description('Answers to the questions')),
                name: v.pipe(v.string(), v.description('Question to be asked to the attendees.')),
                type: v.pipe(
                  v.picklist(['single', 'multiple']),
                  v.description(
                    'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                  ),
                ),
              }),
            ),
          ),
          v.description('Array of Polls'),
        ),
        title: v.pipe(v.string(), v.description('Title for the poll.')),
      }),
    ),
    v.description('Poll'),
  ),
  v.metadata({ ref: 'Poll' }),
)

export type Poll = v.InferOutput<typeof PollSchema>

export const PollListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        polls: v.pipe(
          v.array(
            v.intersect([
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.description('ID of Poll')),
                  status: v.pipe(
                    v.picklist(['notstart', 'started', 'ended', 'sharing']),
                    v.description(
                      'Status of Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
                    ),
                  ),
                }),
              ),
              v.pipe(
                v.partial(
                  v.object({
                    questions: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            answers: v.pipe(
                              v.array(v.string()),
                              v.description('Answers to the questions'),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.description('Question to be asked to the attendees.'),
                            ),
                            type: v.pipe(
                              v.picklist(['single', 'multiple']),
                              v.description(
                                'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description('Array of Polls'),
                    ),
                    title: v.pipe(v.string(), v.description('Title for the poll.')),
                  }),
                ),
                v.description('Poll'),
              ),
            ]),
          ),
          v.description('Array of Polls'),
        ),
        total_records: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of all records available across pages'),
        ),
      }),
    ),
    v.description('Poll List'),
  ),
  v.metadata({ ref: 'PollList' }),
)

export type PollList = v.InferOutput<typeof PollListSchema>

export const ProfileSchema = v.pipe(
  v.partial(
    v.object({
      recording_storage_location: v.partial(
        v.object({
          allowed_values: v.pipe(
            v.array(v.string()),
            v.description(
              'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
            ),
          ),
          value: v.pipe(v.string(), v.description('Abbreviated country code.')),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Profile' }),
)

export type Profile = v.InferOutput<typeof ProfileSchema>

export const QOSAudioSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        avg_loss: v.pipe(
          v.string(),
          v.description(
            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
          ),
        ),
        bitrate: v.pipe(
          v.string(),
          v.description(
            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
          ),
        ),
        jitter: v.pipe(
          v.string(),
          v.description(
            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
          ),
        ),
        latency: v.pipe(
          v.string(),
          v.description(
            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
          ),
        ),
        max_loss: v.pipe(
          v.string(),
          v.description(
            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
          ),
        ),
      }),
    ),
    v.description('Quality of Service object.'),
  ),
  v.metadata({ ref: 'QOSAudio' }),
)

export type QOSAudio = v.InferOutput<typeof QOSAudioSchema>

export const QOSParticipantSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        device: v.pipe(
          v.string(),
          v.description('The type of device using which the participant joined the meeting.'),
        ),
        domain: v.pipe(v.string(), v.description("Participant's PC domain.")),
        harddisk_id: v.pipe(v.string(), v.description("Participant's hard disk ID.")),
        ip_address: v.pipe(v.string(), v.description("Participant's IP address.")),
        join_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which participant joined the meeting.'),
        ),
        leave_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which participant left the meeting.'),
        ),
        location: v.pipe(v.string(), v.description("Participant's location.")),
        mac_addr: v.pipe(v.string(), v.description("Participant's MAC address.")),
        pc_name: v.pipe(v.string(), v.description("Participant's PC name.")),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Participant ID.'),
        ),
        user_name: v.pipe(v.string(), v.description('Participant display name.')),
        user_qos: v.pipe(
          v.array(
            v.partial(
              v.object({
                as_device_from_crc: v.pipe(
                  v.partial(
                    v.object({
                      avg_loss: v.pipe(
                        v.string(),
                        v.description(
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        ),
                      ),
                      bitrate: v.pipe(
                        v.string(),
                        v.description(
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        ),
                      ),
                      jitter: v.pipe(
                        v.string(),
                        v.description(
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        ),
                      ),
                      latency: v.pipe(
                        v.string(),
                        v.description(
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        ),
                      ),
                      max_loss: v.pipe(
                        v.string(),
                        v.description(
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                  ),
                ),
                as_device_to_crc: v.pipe(
                  v.partial(
                    v.object({
                      avg_loss: v.pipe(
                        v.string(),
                        v.description(
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        ),
                      ),
                      bitrate: v.pipe(
                        v.string(),
                        v.description(
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        ),
                      ),
                      jitter: v.pipe(
                        v.string(),
                        v.description(
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        ),
                      ),
                      latency: v.pipe(
                        v.string(),
                        v.description(
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        ),
                      ),
                      max_loss: v.pipe(
                        v.string(),
                        v.description(
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                  ),
                ),
                as_input: v.pipe(
                  v.intersect([
                    v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Quality of Service object.'),
                    ),
                    v.partial(
                      v.object({
                        frame_rate: v.pipe(
                          v.string(),
                          v.description(
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                          ),
                        ),
                        resolution: v.pipe(
                          v.string(),
                          v.description(
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                          ),
                        ),
                      }),
                    ),
                  ]),
                  v.description('Quality of service object.'),
                ),
                as_output: v.pipe(
                  v.intersect([
                    v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Quality of Service object.'),
                    ),
                    v.partial(
                      v.object({
                        frame_rate: v.pipe(
                          v.string(),
                          v.description(
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                          ),
                        ),
                        resolution: v.pipe(
                          v.string(),
                          v.description(
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                          ),
                        ),
                      }),
                    ),
                  ]),
                  v.description('Quality of service object.'),
                ),
                audio_device_from_crc: v.pipe(
                  v.partial(
                    v.object({
                      avg_loss: v.pipe(
                        v.string(),
                        v.description(
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        ),
                      ),
                      bitrate: v.pipe(
                        v.string(),
                        v.description(
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        ),
                      ),
                      jitter: v.pipe(
                        v.string(),
                        v.description(
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        ),
                      ),
                      latency: v.pipe(
                        v.string(),
                        v.description(
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        ),
                      ),
                      max_loss: v.pipe(
                        v.string(),
                        v.description(
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                  ),
                ),
                audio_device_to_crc: v.pipe(
                  v.partial(
                    v.object({
                      avg_loss: v.pipe(
                        v.string(),
                        v.description(
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        ),
                      ),
                      bitrate: v.pipe(
                        v.string(),
                        v.description(
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        ),
                      ),
                      jitter: v.pipe(
                        v.string(),
                        v.description(
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        ),
                      ),
                      latency: v.pipe(
                        v.string(),
                        v.description(
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        ),
                      ),
                      max_loss: v.pipe(
                        v.string(),
                        v.description(
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                  ),
                ),
                audio_input: v.pipe(
                  v.partial(
                    v.object({
                      avg_loss: v.pipe(
                        v.string(),
                        v.description(
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        ),
                      ),
                      bitrate: v.pipe(
                        v.string(),
                        v.description(
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        ),
                      ),
                      jitter: v.pipe(
                        v.string(),
                        v.description(
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        ),
                      ),
                      latency: v.pipe(
                        v.string(),
                        v.description(
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        ),
                      ),
                      max_loss: v.pipe(
                        v.string(),
                        v.description(
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Quality of Service object.'),
                ),
                audio_output: v.pipe(
                  v.partial(
                    v.object({
                      avg_loss: v.pipe(
                        v.string(),
                        v.description(
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        ),
                      ),
                      bitrate: v.pipe(
                        v.string(),
                        v.description(
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        ),
                      ),
                      jitter: v.pipe(
                        v.string(),
                        v.description(
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        ),
                      ),
                      latency: v.pipe(
                        v.string(),
                        v.description(
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        ),
                      ),
                      max_loss: v.pipe(
                        v.string(),
                        v.description(
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Quality of Service object.'),
                ),
                cpu_usage: v.partial(
                  v.object({
                    system_max_cpu_usage: v.pipe(
                      v.string(),
                      v.description('System Maximum CPU Usage'),
                    ),
                    zoom_avg_cpu_usage: v.pipe(v.string(), v.description('Zoom Average CPU Usage')),
                    zoom_max_cpu_usage: v.pipe(v.string(), v.description('Zoom Maximum CPU Usage')),
                    zoom_min_cpu_usage: v.pipe(v.string(), v.description('Zoom Minimum CPU Usage')),
                  }),
                ),
                date_time: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Date-time of QOS'),
                ),
                video_device_from_crc: v.pipe(
                  v.partial(
                    v.object({
                      avg_loss: v.pipe(
                        v.string(),
                        v.description(
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        ),
                      ),
                      bitrate: v.pipe(
                        v.string(),
                        v.description(
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        ),
                      ),
                      jitter: v.pipe(
                        v.string(),
                        v.description(
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        ),
                      ),
                      latency: v.pipe(
                        v.string(),
                        v.description(
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        ),
                      ),
                      max_loss: v.pipe(
                        v.string(),
                        v.description(
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                  ),
                ),
                video_device_to_crc: v.pipe(
                  v.partial(
                    v.object({
                      avg_loss: v.pipe(
                        v.string(),
                        v.description(
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        ),
                      ),
                      bitrate: v.pipe(
                        v.string(),
                        v.description(
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        ),
                      ),
                      jitter: v.pipe(
                        v.string(),
                        v.description(
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        ),
                      ),
                      latency: v.pipe(
                        v.string(),
                        v.description(
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        ),
                      ),
                      max_loss: v.pipe(
                        v.string(),
                        v.description(
                          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                  ),
                ),
                video_input: v.pipe(
                  v.intersect([
                    v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Quality of Service object.'),
                    ),
                    v.partial(
                      v.object({
                        frame_rate: v.pipe(
                          v.string(),
                          v.description(
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                          ),
                        ),
                        resolution: v.pipe(
                          v.string(),
                          v.description(
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                          ),
                        ),
                      }),
                    ),
                  ]),
                  v.description('Quality of service object.'),
                ),
                video_output: v.pipe(
                  v.intersect([
                    v.pipe(
                      v.partial(
                        v.object({
                          avg_loss: v.pipe(
                            v.string(),
                            v.description(
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            ),
                          ),
                          bitrate: v.pipe(
                            v.string(),
                            v.description(
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            ),
                          ),
                          jitter: v.pipe(
                            v.string(),
                            v.description(
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          latency: v.pipe(
                            v.string(),
                            v.description(
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            ),
                          ),
                          max_loss: v.pipe(
                            v.string(),
                            v.description(
                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Quality of Service object.'),
                    ),
                    v.partial(
                      v.object({
                        frame_rate: v.pipe(
                          v.string(),
                          v.description(
                            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                          ),
                        ),
                        resolution: v.pipe(
                          v.string(),
                          v.description(
                            'The number of pixels in each dimension that can be displayed by your video camera.',
                          ),
                        ),
                      }),
                    ),
                  ]),
                  v.description('Quality of service object.'),
                ),
              }),
            ),
          ),
          v.description('Quality of service provided to the user.'),
        ),
        version: v.pipe(v.string(), v.description("Participant's Zoom Client version.")),
      }),
    ),
    v.description('Participant QOS.'),
  ),
  v.metadata({ ref: 'QOSParticipant' }),
)

export type QOSParticipant = v.InferOutput<typeof QOSParticipantSchema>

export const QOSParticipantListSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.object({
          next_page_token: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
              ),
            ),
          ),
          page_count: v.optional(
            v.pipe(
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
              v.description('The number of pages returned for the request made.'),
            ),
          ),
          page_size: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.maxValue(10)), 1),
            v.description('The number of items per page.'),
          ),
          total_records: v.optional(
            v.pipe(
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
              v.description('The number of all records available across pages.'),
            ),
          ),
        }),
        v.description('Pagination object.'),
      ),
      v.partial(
        v.object({
          participants: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    device: v.pipe(
                      v.string(),
                      v.description(
                        'The type of device using which the participant joined the meeting.',
                      ),
                    ),
                    domain: v.pipe(v.string(), v.description("Participant's PC domain.")),
                    harddisk_id: v.pipe(v.string(), v.description("Participant's hard disk ID.")),
                    ip_address: v.pipe(v.string(), v.description("Participant's IP address.")),
                    join_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The time at which participant joined the meeting.'),
                    ),
                    leave_time: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The time at which participant left the meeting.'),
                    ),
                    location: v.pipe(v.string(), v.description("Participant's location.")),
                    mac_addr: v.pipe(v.string(), v.description("Participant's MAC address.")),
                    pc_name: v.pipe(v.string(), v.description("Participant's PC name.")),
                    user_id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('Participant ID.'),
                    ),
                    user_name: v.pipe(v.string(), v.description('Participant display name.')),
                    user_qos: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            as_device_from_crc: v.pipe(
                              v.partial(
                                v.object({
                                  avg_loss: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    ),
                                  ),
                                  bitrate: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    ),
                                  ),
                                  jitter: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    ),
                                  ),
                                  latency: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    ),
                                  ),
                                  max_loss: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                              ),
                            ),
                            as_device_to_crc: v.pipe(
                              v.partial(
                                v.object({
                                  avg_loss: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    ),
                                  ),
                                  bitrate: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    ),
                                  ),
                                  jitter: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    ),
                                  ),
                                  latency: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    ),
                                  ),
                                  max_loss: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                              ),
                            ),
                            as_input: v.pipe(
                              v.intersect([
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('Quality of Service object.'),
                                ),
                                v.partial(
                                  v.object({
                                    frame_rate: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      ),
                                    ),
                                    resolution: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The number of pixels in each dimension that can be displayed by your video camera.',
                                      ),
                                    ),
                                  }),
                                ),
                              ]),
                              v.description('Quality of service object.'),
                            ),
                            as_output: v.pipe(
                              v.intersect([
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('Quality of Service object.'),
                                ),
                                v.partial(
                                  v.object({
                                    frame_rate: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      ),
                                    ),
                                    resolution: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The number of pixels in each dimension that can be displayed by your video camera.',
                                      ),
                                    ),
                                  }),
                                ),
                              ]),
                              v.description('Quality of service object.'),
                            ),
                            audio_device_from_crc: v.pipe(
                              v.partial(
                                v.object({
                                  avg_loss: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    ),
                                  ),
                                  bitrate: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    ),
                                  ),
                                  jitter: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    ),
                                  ),
                                  latency: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    ),
                                  ),
                                  max_loss: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                              ),
                            ),
                            audio_device_to_crc: v.pipe(
                              v.partial(
                                v.object({
                                  avg_loss: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    ),
                                  ),
                                  bitrate: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    ),
                                  ),
                                  jitter: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    ),
                                  ),
                                  latency: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    ),
                                  ),
                                  max_loss: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                              ),
                            ),
                            audio_input: v.pipe(
                              v.partial(
                                v.object({
                                  avg_loss: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    ),
                                  ),
                                  bitrate: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    ),
                                  ),
                                  jitter: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    ),
                                  ),
                                  latency: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    ),
                                  ),
                                  max_loss: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Quality of Service object.'),
                            ),
                            audio_output: v.pipe(
                              v.partial(
                                v.object({
                                  avg_loss: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    ),
                                  ),
                                  bitrate: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    ),
                                  ),
                                  jitter: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    ),
                                  ),
                                  latency: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    ),
                                  ),
                                  max_loss: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Quality of Service object.'),
                            ),
                            cpu_usage: v.partial(
                              v.object({
                                system_max_cpu_usage: v.pipe(
                                  v.string(),
                                  v.description('System Maximum CPU Usage'),
                                ),
                                zoom_avg_cpu_usage: v.pipe(
                                  v.string(),
                                  v.description('Zoom Average CPU Usage'),
                                ),
                                zoom_max_cpu_usage: v.pipe(
                                  v.string(),
                                  v.description('Zoom Maximum CPU Usage'),
                                ),
                                zoom_min_cpu_usage: v.pipe(
                                  v.string(),
                                  v.description('Zoom Minimum CPU Usage'),
                                ),
                              }),
                            ),
                            date_time: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('Date-time of QOS'),
                            ),
                            video_device_from_crc: v.pipe(
                              v.partial(
                                v.object({
                                  avg_loss: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    ),
                                  ),
                                  bitrate: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    ),
                                  ),
                                  jitter: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    ),
                                  ),
                                  latency: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    ),
                                  ),
                                  max_loss: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                              ),
                            ),
                            video_device_to_crc: v.pipe(
                              v.partial(
                                v.object({
                                  avg_loss: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    ),
                                  ),
                                  bitrate: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    ),
                                  ),
                                  jitter: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    ),
                                  ),
                                  latency: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    ),
                                  ),
                                  max_loss: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                              ),
                            ),
                            video_input: v.pipe(
                              v.intersect([
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('Quality of Service object.'),
                                ),
                                v.partial(
                                  v.object({
                                    frame_rate: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      ),
                                    ),
                                    resolution: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The number of pixels in each dimension that can be displayed by your video camera.',
                                      ),
                                    ),
                                  }),
                                ),
                              ]),
                              v.description('Quality of service object.'),
                            ),
                            video_output: v.pipe(
                              v.intersect([
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      avg_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        ),
                                      ),
                                      bitrate: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        ),
                                      ),
                                      jitter: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      latency: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        ),
                                      ),
                                      max_loss: v.pipe(
                                        v.string(),
                                        v.description(
                                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('Quality of Service object.'),
                                ),
                                v.partial(
                                  v.object({
                                    frame_rate: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      ),
                                    ),
                                    resolution: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The number of pixels in each dimension that can be displayed by your video camera.',
                                      ),
                                    ),
                                  }),
                                ),
                              ]),
                              v.description('Quality of service object.'),
                            ),
                          }),
                        ),
                      ),
                      v.description('Quality of service provided to the user.'),
                    ),
                    version: v.pipe(
                      v.string(),
                      v.description("Participant's Zoom Client version."),
                    ),
                  }),
                ),
                v.description('Participant QOS.'),
              ),
            ),
            v.description('Array of user objects.'),
          ),
        }),
      ),
    ]),
    v.description('Participant QOS list.'),
  ),
  v.metadata({ ref: 'QOSParticipantList' }),
)

export type QOSParticipantList = v.InferOutput<typeof QOSParticipantListSchema>

export const QOSVideoSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            avg_loss: v.pipe(
              v.string(),
              v.description(
                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
              ),
            ),
            bitrate: v.pipe(
              v.string(),
              v.description(
                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
              ),
            ),
            jitter: v.pipe(
              v.string(),
              v.description(
                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
              ),
            ),
            latency: v.pipe(
              v.string(),
              v.description(
                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
              ),
            ),
            max_loss: v.pipe(
              v.string(),
              v.description(
                'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
              ),
            ),
          }),
        ),
        v.description('Quality of Service object.'),
      ),
      v.partial(
        v.object({
          frame_rate: v.pipe(
            v.string(),
            v.description(
              'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
            ),
          ),
          resolution: v.pipe(
            v.string(),
            v.description(
              'The number of pixels in each dimension that can be displayed by your video camera.',
            ),
          ),
        }),
      ),
    ]),
    v.description('Quality of service object.'),
  ),
  v.metadata({ ref: 'QOSVideo' }),
)

export type QOSVideo = v.InferOutput<typeof QOSVideoSchema>

export const QoSPhoneSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        avg_loss: v.pipe(
          v.string(),
          v.description(
            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
          ),
        ),
        bitrate: v.pipe(
          v.string(),
          v.description(
            'The number of bits per second that can be transmitted along a digital network.',
          ),
        ),
        jitter: v.pipe(
          v.string(),
          v.description('The variation in the delay of received packets.'),
        ),
        max_loss: v.pipe(
          v.string(),
          v.description(
            'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
          ),
        ),
        mos: v.pipe(
          v.string(),
          v.description(
            'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
          ),
        ),
        network_delay: v.pipe(
          v.string(),
          v.description(
            'The amount of time it takes for a VoIP packet to travel from one point to another.',
          ),
        ),
      }),
    ),
    v.description('Quality of Service object.'),
  ),
  v.metadata({ ref: 'QoSPhone' }),
)

export type QoSPhone = v.InferOutput<typeof QoSPhoneSchema>

export const RecordingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deleted_time: v.pipe(
          v.string(),
          v.description(
            'The time at which recording was deleted. Returned in the response only for trash query.',
          ),
        ),
        download_url: v.pipe(
          v.string(),
          v.description(
            "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
          ),
        ),
        file_size: v.pipe(v.number(), v.description('The recording file size.')),
        file_type: v.pipe(
          v.string(),
          v.description(
            'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description('The recording file ID. Included in the response of general query.'),
        ),
        meeting_id: v.pipe(v.string(), v.description('The meeting ID. ')),
        play_url: v.pipe(
          v.string(),
          v.description('The URL using which a recording file can be played.'),
        ),
        recording_end: v.pipe(
          v.string(),
          v.description('The recording end time. Response in general query.'),
        ),
        recording_start: v.pipe(v.string(), v.description('The recording start time.')),
        recording_type: v.pipe(
          v.string(),
          v.description(
            'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
          ),
        ),
        status: v.pipe(v.literal('completed'), v.description('The recording status.')),
      }),
    ),
    v.description('Recording file object.'),
  ),
  v.metadata({ ref: 'Recording' }),
)

export type Recording = v.InferOutput<typeof RecordingSchema>

export const RecordingListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        recording_files: v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  deleted_time: v.pipe(
                    v.string(),
                    v.description(
                      'The time at which recording was deleted. Returned in the response only for trash query.',
                    ),
                  ),
                  download_url: v.pipe(
                    v.string(),
                    v.description(
                      "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                    ),
                  ),
                  file_size: v.pipe(v.number(), v.description('The recording file size.')),
                  file_type: v.pipe(
                    v.string(),
                    v.description(
                      'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                    ),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description(
                      'The recording file ID. Included in the response of general query.',
                    ),
                  ),
                  meeting_id: v.pipe(v.string(), v.description('The meeting ID. ')),
                  play_url: v.pipe(
                    v.string(),
                    v.description('The URL using which a recording file can be played.'),
                  ),
                  recording_end: v.pipe(
                    v.string(),
                    v.description('The recording end time. Response in general query.'),
                  ),
                  recording_start: v.pipe(v.string(), v.description('The recording start time.')),
                  recording_type: v.pipe(
                    v.string(),
                    v.description(
                      'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                    ),
                  ),
                  status: v.pipe(v.literal('completed'), v.description('The recording status.')),
                }),
              ),
              v.description('Recording file object.'),
            ),
          ),
          v.description('List of recording file.'),
        ),
      }),
    ),
    v.description('List of recording file.'),
  ),
  v.metadata({ ref: 'RecordingList' }),
)

export type RecordingList = v.InferOutput<typeof RecordingListSchema>

export const RecordingMeetingSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          account_id: v.pipe(v.string(), v.description('Unique Identifier of the user account.')),
          duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('Meeting duration.')),
          host_id: v.pipe(v.string(), v.description('ID of the user set as host of meeting.')),
          id: v.pipe(v.string(), v.description('Meeting ID - also known as the meeting number.')),
          recording_count: v.pipe(
            v.string(),
            v.description('Number of recording files returned in the response of this API call.'),
          ),
          start_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the meeting started.'),
          ),
          topic: v.pipe(v.string(), v.description('Meeting topic.')),
          total_size: v.pipe(v.string(), v.description('Total size of the recording.')),
          type: v.pipe(
            v.string(),
            v.description(
              'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
            ),
          ),
          uuid: v.pipe(
            v.string(),
            v.description(
              'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
            ),
          ),
        }),
      ),
      v.pipe(
        v.partial(
          v.object({
            recording_files: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      deleted_time: v.pipe(
                        v.string(),
                        v.description(
                          'The time at which recording was deleted. Returned in the response only for trash query.',
                        ),
                      ),
                      download_url: v.pipe(
                        v.string(),
                        v.description(
                          "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                        ),
                      ),
                      file_size: v.pipe(v.number(), v.description('The recording file size.')),
                      file_type: v.pipe(
                        v.string(),
                        v.description(
                          'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                        ),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description(
                          'The recording file ID. Included in the response of general query.',
                        ),
                      ),
                      meeting_id: v.pipe(v.string(), v.description('The meeting ID. ')),
                      play_url: v.pipe(
                        v.string(),
                        v.description('The URL using which a recording file can be played.'),
                      ),
                      recording_end: v.pipe(
                        v.string(),
                        v.description('The recording end time. Response in general query.'),
                      ),
                      recording_start: v.pipe(
                        v.string(),
                        v.description('The recording start time.'),
                      ),
                      recording_type: v.pipe(
                        v.string(),
                        v.description(
                          'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                        ),
                      ),
                      status: v.pipe(
                        v.literal('completed'),
                        v.description('The recording status.'),
                      ),
                    }),
                  ),
                  v.description('Recording file object.'),
                ),
              ),
              v.description('List of recording file.'),
            ),
          }),
        ),
        v.description('List of recording file.'),
      ),
    ]),
    v.description('The recording meeting object.'),
  ),
  v.metadata({ ref: 'RecordingMeeting' }),
)

export type RecordingMeeting = v.InferOutput<typeof RecordingMeetingSchema>

export const RecordingMeetingListSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.partial(
          v.object({
            from: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('Start Date.'),
            ),
            to: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('End Date.'),
            ),
          }),
        ),
        v.description('DateTime Object.'),
      ),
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
          page_size: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
            v.description('The number of records returned within a single API call.'),
          ),
          total_records: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of all records available across pages.'),
            ),
          ),
        }),
        v.description('Pagination object.'),
      ),
      v.partial(
        v.object({
          meetings: v.pipe(
            v.array(
              v.pipe(
                v.intersect([
                  v.partial(
                    v.object({
                      account_id: v.pipe(
                        v.string(),
                        v.description('Unique Identifier of the user account.'),
                      ),
                      duration: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Meeting duration.'),
                      ),
                      host_id: v.pipe(
                        v.string(),
                        v.description('ID of the user set as host of meeting.'),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('Meeting ID - also known as the meeting number.'),
                      ),
                      recording_count: v.pipe(
                        v.string(),
                        v.description(
                          'Number of recording files returned in the response of this API call.',
                        ),
                      ),
                      start_time: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('The time at which the meeting started.'),
                      ),
                      topic: v.pipe(v.string(), v.description('Meeting topic.')),
                      total_size: v.pipe(v.string(), v.description('Total size of the recording.')),
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                        ),
                      ),
                      uuid: v.pipe(
                        v.string(),
                        v.description(
                          'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
                        ),
                      ),
                    }),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        recording_files: v.pipe(
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  deleted_time: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The time at which recording was deleted. Returned in the response only for trash query.',
                                    ),
                                  ),
                                  download_url: v.pipe(
                                    v.string(),
                                    v.description(
                                      "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                                    ),
                                  ),
                                  file_size: v.pipe(
                                    v.number(),
                                    v.description('The recording file size.'),
                                  ),
                                  file_type: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                                    ),
                                  ),
                                  id: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The recording file ID. Included in the response of general query.',
                                    ),
                                  ),
                                  meeting_id: v.pipe(v.string(), v.description('The meeting ID. ')),
                                  play_url: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The URL using which a recording file can be played.',
                                    ),
                                  ),
                                  recording_end: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The recording end time. Response in general query.',
                                    ),
                                  ),
                                  recording_start: v.pipe(
                                    v.string(),
                                    v.description('The recording start time.'),
                                  ),
                                  recording_type: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                                    ),
                                  ),
                                  status: v.pipe(
                                    v.literal('completed'),
                                    v.description('The recording status.'),
                                  ),
                                }),
                              ),
                              v.description('Recording file object.'),
                            ),
                          ),
                          v.description('List of recording file.'),
                        ),
                      }),
                    ),
                    v.description('List of recording file.'),
                  ),
                ]),
                v.description('The recording meeting object.'),
              ),
            ),
            v.description('List of recordings.'),
          ),
        }),
      ),
    ]),
    v.description('List of recordings.'),
  ),
  v.metadata({ ref: 'RecordingMeetingList' }),
)

export type RecordingMeetingList = v.InferOutput<typeof RecordingMeetingListSchema>

export const RecordingRegistrantListSchema = v.pipe(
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
              v.description('The total number of all the records available across pages.'),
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
                v.partial(v.object({ id: v.string() })),
                v.pipe(
                  v.pipe(
                    v.object({
                      address: v.optional(
                        v.pipe(v.string(), v.description("Registrant's address.")),
                      ),
                      city: v.optional(v.pipe(v.string(), v.description("Registrant's city."))),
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
                              v.partial(v.object({ title: v.string(), value: v.string() })),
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
                        v.pipe(v.string(), v.description("Registrant's job title.")),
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
                        v.pipe(v.string(), v.description("Registrant's Organization.")),
                      ),
                      phone: v.optional(
                        v.pipe(v.string(), v.description("Registrant's Phone number.")),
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
                        v.pipe(v.string(), v.description("Registrant's State/Province.")),
                      ),
                      zip: v.optional(
                        v.pipe(v.string(), v.description("Registrant's Zip/Postal Code.")),
                      ),
                    }),
                    v.description('Registrant base object.'),
                  ),
                  v.description(' Registrant.'),
                ),
              ]),
            ),
            v.description('List of Registrant objects'),
          ),
        }),
      ),
    ]),
    v.description('List of Recording Registration'),
  ),
  v.metadata({ ref: 'RecordingRegistrantList' }),
)

export type RecordingRegistrantList = v.InferOutput<typeof RecordingRegistrantListSchema>

export const RecordingRegistrantQuestionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        custom_questions: v.pipe(
          v.array(
            v.partial(
              v.object({
                answers: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Answer choices for the question. Can not be used with Short answer type.',
                  ),
                ),
                required: v.pipe(
                  v.boolean(),
                  v.description(
                    'State whether registrants are required to answer custom questions or not.',
                  ),
                ),
                title: v.pipe(v.string(), v.description('Title of the question.')),
                type: v.pipe(
                  v.picklist(['short', 'single', 'multiple']),
                  v.description('The type of registration question and answers.'),
                ),
              }),
            ),
          ),
          v.description('Array of Registrant Custom Questions'),
        ),
        questions: v.pipe(
          v.array(
            v.partial(
              v.object({
                field_name: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description('Field name.'),
                ),
                required: v.pipe(
                  v.boolean(),
                  v.description(
                    'State whether the field is required to be answered by the registrant or not.',
                  ),
                ),
              }),
            ),
          ),
          v.description('Array of Registrant Questions'),
        ),
      }),
    ),
    v.description('Recording Registrant Questions'),
  ),
  v.metadata({ ref: 'RecordingRegistrantQuestions' }),
)

export type RecordingRegistrantQuestions = v.InferOutput<typeof RecordingRegistrantQuestionsSchema>

export const RecordingRegistrantStatusSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.picklist(['approve', 'deny']),
      registrants: v.optional(
        v.pipe(
          v.array(v.partial(v.object({ id: v.string() }))),
          v.description('List of registrants'),
        ),
      ),
    }),
    v.description('Registrant Status'),
  ),
  v.metadata({ ref: 'RecordingRegistrantStatus' }),
)

export type RecordingRegistrantStatus = v.InferOutput<typeof RecordingRegistrantStatusSchema>

export const RecordingSettingsSchema = v.pipe(
  v.partial(
    v.object({
      approval_type: v.pipe(
        v.union([v.literal(0), v.literal(1), v.literal(2)]),
        v.description(
          'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
        ),
      ),
      authentication_domains: v.pipe(v.string(), v.description('Authentication domains.')),
      authentication_option: v.pipe(v.string(), v.description('Authentication Options.')),
      on_demand: v.pipe(
        v.boolean(),
        v.description('Determine whether registration  isrequired to view the recording.'),
      ),
      password: v.pipe(
        v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(10)),
        v.description(
          'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
        ),
      ),
      recording_authentication: v.pipe(
        v.boolean(),
        v.description('Only authenticated users can view.'),
      ),
      send_email_to_host: v.pipe(
        v.boolean(),
        v.description(
          'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
        ),
      ),
      share_recording: v.pipe(
        v.picklist(['publicly', 'internally', 'none']),
        v.description('Determine how the meeting recording is shared.'),
      ),
      show_social_share_buttons: v.pipe(
        v.boolean(),
        v.description(
          'Show social share buttons on registration page. This applies for On-demand recordings only.',
        ),
      ),
      topic: v.pipe(v.string(), v.description('Name of the recording.')),
      viewer_download: v.pipe(
        v.boolean(),
        v.description('Determine whether a viewer can download the recording file or not.'),
      ),
    }),
  ),
  v.metadata({ ref: 'RecordingSettings' }),
)

export type RecordingSettings = v.InferOutput<typeof RecordingSettingsSchema>

export const RecurrenceSchema = v.pipe(
  v.pipe(
    v.object({
      end_date_time: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
          ),
        ),
      ),
      end_times: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
        v.description(
          'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
        ),
      ),
      monthly_day: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 1),
        v.description(
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
        ),
      ),
      monthly_week: v.optional(
        v.pipe(
          v.union([v.literal(-1), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          v.description(
            "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
          ),
        ),
      ),
      monthly_week_day: v.optional(
        v.pipe(
          v.union([
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
          ]),
          v.description(
            "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
          ),
        ),
      ),
      repeat_interval: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
          ),
        ),
      ),
      type: v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
        v.description(
          'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
        ),
      ),
      weekly_days: v.pipe(
        v.optional(v.picklist(['1', '2', '3', '4', '5', '6', '7']), '1'),
        v.description(
          'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
        ),
      ),
    }),
    v.description(
      'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
    ),
  ),
  v.metadata({ ref: 'Recurrence' }),
)

export type Recurrence = v.InferOutput<typeof RecurrenceSchema>

export const RegistrantSchema = v.pipe(
  v.pipe(
    v.object({
      address: v.optional(v.pipe(v.string(), v.description("Registrant's address."))),
      city: v.optional(v.pipe(v.string(), v.description("Registrant's city."))),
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
              v.partial(v.object({ title: v.string(), value: v.string() })),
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
      industry: v.optional(v.pipe(v.string(), v.description("Registrant's Industry."))),
      job_title: v.optional(v.pipe(v.string(), v.description("Registrant's job title."))),
      last_name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description("Registrant's last name.")),
      ),
      no_of_employees: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
          ),
        ),
      ),
      org: v.optional(v.pipe(v.string(), v.description("Registrant's Organization."))),
      phone: v.optional(v.pipe(v.string(), v.description("Registrant's Phone number."))),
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
      state: v.optional(v.pipe(v.string(), v.description("Registrant's State/Province."))),
      zip: v.optional(v.pipe(v.string(), v.description("Registrant's Zip/Postal Code."))),
    }),
    v.description('Registrant base object.'),
  ),
  v.metadata({ ref: 'Registrant' }),
)

export type Registrant = v.InferOutput<typeof RegistrantSchema>

export const RegistrantListSchema = v.pipe(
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
              v.description('The total number of all the records available across pages.'),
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
                v.partial(v.object({ id: v.pipe(v.string(), v.description('Registrant ID.')) })),
                v.pipe(
                  v.pipe(
                    v.object({
                      address: v.optional(
                        v.pipe(v.string(), v.description("Registrant's address.")),
                      ),
                      city: v.optional(v.pipe(v.string(), v.description("Registrant's city."))),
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
                              v.partial(v.object({ title: v.string(), value: v.string() })),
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
                        v.pipe(v.string(), v.description("Registrant's job title.")),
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
                        v.pipe(v.string(), v.description("Registrant's Organization.")),
                      ),
                      phone: v.optional(
                        v.pipe(v.string(), v.description("Registrant's Phone number.")),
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
                        v.pipe(v.string(), v.description("Registrant's State/Province.")),
                      ),
                      zip: v.optional(
                        v.pipe(v.string(), v.description("Registrant's Zip/Postal Code.")),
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
  v.metadata({ ref: 'RegistrantList' }),
)

export type RegistrantList = v.InferOutput<typeof RegistrantListSchema>

export const RegistrantStatusSchema = v.pipe(
  v.object({
    action: v.pipe(
      v.picklist(['approve', 'cancel', 'deny']),
      v.description(
        "Registrant Status:<br>`approve` - Approve registrant.<br>`cancel` - Cancel previously approved registrant's registration.<br>`deny` - Deny registrant.",
      ),
    ),
    registrants: v.optional(
      v.pipe(
        v.array(v.partial(v.object({ email: v.string(), id: v.string() }))),
        v.description('List of registrants.'),
      ),
    ),
  }),
  v.metadata({ ref: 'RegistrantStatus' }),
)

export type RegistrantStatus = v.InferOutput<typeof RegistrantStatusSchema>

export const RoleListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        roles: v.pipe(
          v.array(
            v.partial(
              v.object({
                description: v.pipe(v.string(), v.description('Role Description')),
                id: v.pipe(v.string(), v.description('Role Id')),
                name: v.pipe(v.string(), v.description('Role Name')),
                total_members: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total members in this role'),
                ),
              }),
            ),
          ),
          v.description('List of Roles objects'),
        ),
        total_records: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of all records available across pages'),
        ),
      }),
    ),
    v.description('List of Roles'),
  ),
  v.metadata({ ref: 'RoleList' }),
)

export type RoleList = v.InferOutput<typeof RoleListSchema>

export const RoleMembersAddSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        members: v.pipe(
          v.array(
            v.partial(
              v.object({
                email: v.pipe(
                  v.string(),
                  v.description(
                    'User email address. Must have id or email, if given id, the email is ignored.',
                  ),
                ),
                id: v.pipe(v.string(), v.description('User ID')),
              }),
            ),
          ),
          v.description("List of Role's members"),
        ),
      }),
    ),
    v.description('Add Role Members'),
  ),
  v.metadata({ ref: 'RoleMembersAdd' }),
)

export type RoleMembersAdd = v.InferOutput<typeof RoleMembersAddSchema>

export const RoleMembersListSchema = v.pipe(
  v.pipe(
    v.object({
      members: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                department: v.pipe(v.string(), v.description('Member Department')),
                email: v.pipe(v.string(), v.description('Member Email')),
                first_name: v.pipe(v.string(), v.description('Member First Name')),
                id: v.pipe(v.string(), v.description('Member ID')),
                last_name: v.pipe(v.string(), v.description('Member Last Name')),
                type: v.pipe(v.pipe(v.number(), v.integer()), v.description('Member Type')),
              }),
            ),
          ),
          v.description('List of a Role Members'),
        ),
      ),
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
        v.description('The page number of the current results.'),
      ),
      page_size: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        v.description('The number of records returned within a single API call.'),
      ),
      total_records: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of all the records available across pages.'),
        ),
      ),
    }),
    v.description('List of a Role Members'),
  ),
  v.metadata({ ref: 'RoleMembersList' }),
)

export type RoleMembersList = v.InferOutput<typeof RoleMembersListSchema>

export const SessionSchema = v.pipe(
  v.pipe(
    v.object({
      agenda: v.optional(v.pipe(v.string(), v.description('Meeting description.'))),
      duration: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Meeting duration (minutes). Used for scheduled meetings only.'),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Password to join the meeting. Password may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
          ),
        ),
      ),
      recurrence: v.optional(
        v.pipe(
          v.object({
            end_date_time: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                ),
              ),
            ),
            end_times: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
              v.description(
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              ),
            ),
            monthly_day: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 1),
              v.description(
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              ),
            ),
            monthly_week: v.optional(
              v.pipe(
                v.union([v.literal(-1), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
                v.description(
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                ),
              ),
            ),
            monthly_week_day: v.optional(
              v.pipe(
                v.union([
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                ]),
                v.description(
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                ),
              ),
            ),
            repeat_interval: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                ),
              ),
            ),
            type: v.pipe(
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
              v.description(
                'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
              ),
            ),
            weekly_days: v.pipe(
              v.optional(v.picklist(['1', '2', '3', '4', '5', '6', '7']), '1'),
              v.description(
                'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
              ),
            ),
          }),
          v.description(
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
          ),
        ),
      ),
      settings: v.optional(
        v.pipe(
          v.object({
            allow_multiple_devices: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                ),
              ),
            ),
            alternative_hosts: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                ),
              ),
            ),
            alternative_hosts_email_notification: v.pipe(
              v.optional(v.boolean(), true),
              v.description(
                'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
              ),
            ),
            approval_type: v.pipe(
              v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
              v.description(
                'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              ),
            ),
            approved_or_denied_countries_or_regions: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    approved_list: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'List of countries/regions from where participants can join this meeting. ',
                      ),
                    ),
                    denied_list: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'List of countries/regions from where participants can not join this meeting. ',
                      ),
                    ),
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                      ),
                    ),
                    method: v.pipe(
                      v.picklist(['approve', 'deny']),
                      v.description(
                        'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'Approve or block users from specific regions/countries from joining this meeting. \n',
                ),
              ),
            ),
            audio: v.pipe(
              v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
              v.description(
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
              ),
            ),
            authentication_domains: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                ),
              ),
            ),
            authentication_exception: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      email: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description('Email address of the participant.'),
                      ),
                      name: v.pipe(v.string(), v.description('Name of the participant.')),
                    }),
                  ),
                ),
                v.description(
                  'The participants added here will receive unique meeting invite links and bypass authentication.',
                ),
              ),
            ),
            authentication_name: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                ),
              ),
            ),
            authentication_option: v.optional(
              v.pipe(v.string(), v.description('Meeting authentication option id.')),
            ),
            auto_recording: v.pipe(
              v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
              v.description(
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              ),
            ),
            breakout_room: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                      ),
                    ),
                    rooms: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            name: v.pipe(v.string(), v.description('Name of the breakout room.')),
                            participants: v.pipe(
                              v.array(v.string()),
                              v.description(
                                'Email addresses of the participants who are to be assigned to the breakout room.',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description('Create room(s).'),
                    ),
                  }),
                ),
                v.description(
                  'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                ),
              ),
            ),
            close_registration: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Close registration after event date'),
            ),
            cn_meeting: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Host meeting in China.'),
            ),
            contact_email: v.optional(
              v.pipe(v.string(), v.description('Contact email for registration')),
            ),
            contact_name: v.optional(
              v.pipe(v.string(), v.description('Contact name for registration')),
            ),
            custom_keys: v.optional(
              v.pipe(
                v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        key: v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(64)),
                          v.description('Custom key associated with the user.'),
                        ),
                        value: v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(256)),
                          v.description('Value of the custom key associated with the user.'),
                        ),
                      }),
                    ),
                  ),
                  v.maxLength(10),
                ),
                v.description('Custom keys and values assigned to the meeting.'),
              ),
            ),
            encryption_type: v.optional(
              v.pipe(
                v.picklist(['enhanced_encryption', 'e2ee']),
                v.description(
                  'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                ),
              ),
            ),
            enforce_login: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                ),
              ),
            ),
            enforce_login_domains: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                ),
              ),
            ),
            global_dial_in_countries: v.optional(
              v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
            ),
            global_dial_in_numbers: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      city: v.pipe(
                        v.string(),
                        v.description('City of the number, if any. For example, Chicago.'),
                      ),
                      country: v.pipe(v.string(), v.description('Country code. For example, BR.')),
                      country_name: v.pipe(
                        v.string(),
                        v.description('Full name of country. For example, Brazil.'),
                      ),
                      number: v.pipe(
                        v.string(),
                        v.description('Phone number. For example, +1 2332357613.'),
                      ),
                      type: v.pipe(
                        v.picklist(['toll', 'tollfree']),
                        v.description('Type of number. '),
                      ),
                    }),
                  ),
                ),
                v.description('Global Dial-in Countries/Regions'),
              ),
            ),
            host_video: v.optional(
              v.pipe(v.boolean(), v.description('Start video when the host joins the meeting.')),
            ),
            in_meeting: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Host meeting in India.'),
            ),
            jbh_time: v.optional(
              v.pipe(
                v.union([v.literal(0), v.literal(5), v.literal(10)]),
                v.description(
                  'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                ),
              ),
            ),
            join_before_host: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
              ),
            ),
            language_interpretation: v.optional(
              v.partial(
                v.object({
                  enable: v.boolean(),
                  interpreters: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          email: v.pipe(
                            v.pipe(v.string(), v.email()),
                            v.description('Email address of the interpreter.'),
                          ),
                          languages: v.pipe(
                            v.string(),
                            v.description(
                              'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description('Information associated with the interpreter.'),
                  ),
                }),
              ),
            ),
            meeting_authentication: v.optional(
              v.pipe(
                v.boolean(),
                v.description('`true`- Only authenticated users can join meetings.'),
              ),
            ),
            mute_upon_entry: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Mute participants upon entry.'),
            ),
            participant_video: v.optional(
              v.pipe(v.boolean(), v.description('Start video when participants join the meeting.')),
            ),
            registrants_confirmation_email: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Send confirmation email to registrants upon successful registration.',
                ),
              ),
            ),
            registrants_email_notification: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                ),
              ),
            ),
            registration_type: v.pipe(
              v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
              v.description(
                'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
              ),
            ),
            show_share_button: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                ),
              ),
            ),
            use_pmi: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
              ),
            ),
            waiting_room: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Enable waiting room'),
            ),
            watermark: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Add watermark when viewing a shared screen.'),
            ),
          }),
          v.description('Meeting settings.'),
        ),
      ),
      start_time: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and specify the time zone. This is only used for scheduled meetings and recurring meetings with a fixed time.",
          ),
        ),
      ),
      timezone: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
          ),
        ),
      ),
      topic: v.optional(v.pipe(v.string(), v.description('Meeting topic.'))),
      tracking_fields: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                field: v.pipe(v.string(), v.description('Tracking fields type')),
                value: v.pipe(v.string(), v.description('Tracking fields value')),
              }),
            ),
          ),
          v.description('Tracking fields'),
        ),
      ),
      type: v.pipe(
        v.optional(v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(8)]), 2),
        v.description(
          'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
        ),
      ),
    }),
    v.description('Base object for sessions.'),
  ),
  v.metadata({ ref: 'Session' }),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const SessionUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      agenda: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(2000)), v.description('Meeting description.')),
      ),
      duration: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Meeting duration (minutes). Used for scheduled meetings only.'),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(10)),
          v.description(
            'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
          ),
        ),
      ),
      recurrence: v.optional(
        v.pipe(
          v.object({
            end_date_time: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                ),
              ),
            ),
            end_times: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
              v.description(
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              ),
            ),
            monthly_day: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 1),
              v.description(
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              ),
            ),
            monthly_week: v.optional(
              v.pipe(
                v.union([v.literal(-1), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
                v.description(
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                ),
              ),
            ),
            monthly_week_day: v.optional(
              v.pipe(
                v.union([
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                ]),
                v.description(
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                ),
              ),
            ),
            repeat_interval: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                ),
              ),
            ),
            type: v.pipe(
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
              v.description(
                'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
              ),
            ),
            weekly_days: v.pipe(
              v.optional(v.picklist(['1', '2', '3', '4', '5', '6', '7']), '1'),
              v.description(
                'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
              ),
            ),
          }),
          v.description(
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
          ),
        ),
      ),
      settings: v.optional(
        v.intersect([
          v.pipe(
            v.object({
              allow_multiple_devices: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                  ),
                ),
              ),
              alternative_hosts: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
                  ),
                ),
              ),
              alternative_hosts_email_notification: v.pipe(
                v.optional(v.boolean(), true),
                v.description(
                  'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                ),
              ),
              approval_type: v.pipe(
                v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
                v.description(
                  'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                ),
              ),
              approved_or_denied_countries_or_regions: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      approved_list: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'List of countries/regions from where participants can join this meeting. ',
                        ),
                      ),
                      denied_list: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'List of countries/regions from where participants can not join this meeting. ',
                        ),
                      ),
                      enable: v.pipe(
                        v.boolean(),
                        v.description(
                          '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                        ),
                      ),
                      method: v.pipe(
                        v.picklist(['approve', 'deny']),
                        v.description(
                          'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Approve or block users from specific regions/countries from joining this meeting. \n',
                  ),
                ),
              ),
              audio: v.pipe(
                v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
                v.description(
                  'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                ),
              ),
              authentication_domains: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                  ),
                ),
              ),
              authentication_exception: v.optional(
                v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        email: v.pipe(
                          v.pipe(v.string(), v.email()),
                          v.description('Email address of the participant.'),
                        ),
                        name: v.pipe(v.string(), v.description('Name of the participant.')),
                      }),
                    ),
                  ),
                  v.description(
                    'The participants added here will receive unique meeting invite links and bypass authentication.',
                  ),
                ),
              ),
              authentication_name: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                  ),
                ),
              ),
              authentication_option: v.optional(
                v.pipe(v.string(), v.description('Meeting authentication option id.')),
              ),
              auto_recording: v.pipe(
                v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
                v.description(
                  'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                ),
              ),
              breakout_room: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      enable: v.pipe(
                        v.boolean(),
                        v.description(
                          'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                        ),
                      ),
                      rooms: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              name: v.pipe(v.string(), v.description('Name of the breakout room.')),
                              participants: v.pipe(
                                v.array(v.string()),
                                v.description(
                                  'Email addresses of the participants who are to be assigned to the breakout room.',
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.description('Create room(s).'),
                      ),
                    }),
                  ),
                  v.description(
                    'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                  ),
                ),
              ),
              close_registration: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Close registration after event date'),
              ),
              cn_meeting: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Host meeting in China.'),
              ),
              contact_email: v.optional(
                v.pipe(v.string(), v.description('Contact email for registration')),
              ),
              contact_name: v.optional(
                v.pipe(v.string(), v.description('Contact name for registration')),
              ),
              custom_keys: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          key: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(64)),
                            v.description('Custom key associated with the user.'),
                          ),
                          value: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(256)),
                            v.description('Value of the custom key associated with the user.'),
                          ),
                        }),
                      ),
                    ),
                    v.maxLength(10),
                  ),
                  v.description('Custom keys and values assigned to the meeting.'),
                ),
              ),
              encryption_type: v.optional(
                v.pipe(
                  v.picklist(['enhanced_encryption', 'e2ee']),
                  v.description(
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  ),
                ),
              ),
              enforce_login: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                  ),
                ),
              ),
              enforce_login_domains: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
                  ),
                ),
              ),
              global_dial_in_countries: v.optional(
                v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
              ),
              global_dial_in_numbers: v.optional(
                v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        city: v.pipe(
                          v.string(),
                          v.description('City of the number, if any. For example, Chicago.'),
                        ),
                        country: v.pipe(
                          v.string(),
                          v.description('Country code. For example, BR.'),
                        ),
                        country_name: v.pipe(
                          v.string(),
                          v.description('Full name of country. For example, Brazil.'),
                        ),
                        number: v.pipe(
                          v.string(),
                          v.description('Phone number. For example, +1 2332357613.'),
                        ),
                        type: v.pipe(
                          v.picklist(['toll', 'tollfree']),
                          v.description('Type of number. '),
                        ),
                      }),
                    ),
                  ),
                  v.description('Global Dial-in Countries/Regions'),
                ),
              ),
              host_video: v.optional(
                v.pipe(v.boolean(), v.description('Start video when the host joins the meeting.')),
              ),
              in_meeting: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Host meeting in India.'),
              ),
              jbh_time: v.optional(
                v.pipe(
                  v.union([v.literal(0), v.literal(5), v.literal(10)]),
                  v.description(
                    'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                  ),
                ),
              ),
              join_before_host: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                ),
              ),
              language_interpretation: v.optional(
                v.partial(
                  v.object({
                    enable: v.boolean(),
                    interpreters: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            email: v.pipe(
                              v.pipe(v.string(), v.email()),
                              v.description('Email address of the interpreter.'),
                            ),
                            languages: v.pipe(
                              v.string(),
                              v.description(
                                'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description('Information associated with the interpreter.'),
                    ),
                  }),
                ),
              ),
              meeting_authentication: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('`true`- Only authenticated users can join meetings.'),
                ),
              ),
              mute_upon_entry: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Mute participants upon entry.'),
              ),
              participant_video: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Start video when participants join the meeting.'),
                ),
              ),
              registrants_confirmation_email: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Send confirmation email to registrants upon successful registration.',
                  ),
                ),
              ),
              registrants_email_notification: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                  ),
                ),
              ),
              registration_type: v.pipe(
                v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
                v.description(
                  'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                ),
              ),
              show_share_button: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
                  ),
                ),
              ),
              use_pmi: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                ),
              ),
              waiting_room: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Enable waiting room'),
              ),
              watermark: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Add watermark when viewing a shared screen.'),
              ),
            }),
            v.description('Meeting settings.'),
          ),
          v.partial(
            v.object({
              registrants_confirmation_email: v.pipe(
                v.boolean(),
                v.description('Send confirmation Email to Registrants'),
              ),
            }),
          ),
        ]),
      ),
      start_time: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
          ),
        ),
      ),
      template_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
          ),
        ),
      ),
      timezone: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
          ),
        ),
      ),
      topic: v.optional(v.pipe(v.string(), v.description('Meeting topic.'))),
      tracking_fields: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                field: v.pipe(v.string(), v.description('Tracking fields type')),
                value: v.pipe(v.string(), v.description('Tracking fields value')),
              }),
            ),
          ),
          v.description('Tracking fields'),
        ),
      ),
      type: v.pipe(
        v.optional(v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(8)]), 2),
        v.description(
          'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
        ),
      ),
    }),
    v.description('Base object for sessions.'),
  ),
  v.metadata({ ref: 'SessionUpdate' }),
)

export type SessionUpdate = v.InferOutput<typeof SessionUpdateSchema>

export const SessionWebinarSchema = v.pipe(
  v.pipe(
    v.object({
      agenda: v.optional(v.pipe(v.string(), v.description('Webinar description.'))),
      duration: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Webinar duration (minutes). Used for scheduled webinars only.'),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Webinar Passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
          ),
        ),
      ),
      recurrence: v.optional(
        v.pipe(
          v.object({
            end_date_time: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                ),
              ),
            ),
            end_times: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
              v.description(
                'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
              ),
            ),
            monthly_day: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                ),
              ),
            ),
            monthly_week: v.optional(
              v.pipe(
                v.union([v.literal(-1), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
                v.description(
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                ),
              ),
            ),
            monthly_week_day: v.optional(
              v.pipe(
                v.union([
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                ]),
                v.description(
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                ),
              ),
            ),
            repeat_interval: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                ),
              ),
            ),
            type: v.pipe(
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
              v.description(
                'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
              ),
            ),
            weekly_days: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                ),
              ),
            ),
          }),
          v.description(
            'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
          ),
        ),
      ),
      settings: v.optional(
        v.pipe(
          v.object({
            allow_multiple_devices: v.optional(
              v.pipe(v.boolean(), v.description('Allow attendees to join from multiple devices.')),
            ),
            alternative_hosts: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Alternative host emails or IDs. Multiple values separated by comma.',
                ),
              ),
            ),
            approval_type: v.pipe(
              v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
              v.description(
                '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              ),
            ),
            attendees_and_panelists_reminder_email_notification: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                      ),
                    ),
                    type: v.pipe(
                      v.union([
                        v.literal(0),
                        v.literal(1),
                        v.literal(2),
                        v.literal(3),
                        v.literal(4),
                        v.literal(5),
                        v.literal(6),
                        v.literal(7),
                      ]),
                      v.description(
                        '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                      ),
                    ),
                  }),
                ),
                v.description('Send reminder email to attendees and panelists.'),
              ),
            ),
            audio: v.pipe(
              v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
              v.description(
                'Determine how participants can join the audio portion of the webinar.',
              ),
            ),
            authentication_domains: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                ),
              ),
            ),
            authentication_name: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                ),
              ),
            ),
            authentication_option: v.optional(
              v.pipe(v.string(), v.description('Webinar authentication option id.')),
            ),
            auto_recording: v.pipe(
              v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
              v.description(
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              ),
            ),
            close_registration: v.optional(
              v.pipe(v.boolean(), v.description('Close registration after event date.')),
            ),
            contact_email: v.optional(
              v.pipe(v.string(), v.description('Contact email for registration')),
            ),
            contact_name: v.optional(
              v.pipe(v.string(), v.description('Contact name for registration')),
            ),
            email_language: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                ),
              ),
            ),
            enforce_login: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                ),
              ),
            ),
            enforce_login_domains: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                ),
              ),
            ),
            follow_up_absentees_email_notification: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                      ),
                    ),
                    type: v.pipe(
                      v.union([
                        v.literal(0),
                        v.literal(1),
                        v.literal(2),
                        v.literal(3),
                        v.literal(4),
                        v.literal(5),
                        v.literal(6),
                        v.literal(7),
                      ]),
                      v.description(
                        '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                      ),
                    ),
                  }),
                ),
                v.description('Send follow-up email to absentees.'),
              ),
            ),
            follow_up_attendees_email_notification: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                      ),
                    ),
                    type: v.pipe(
                      v.union([
                        v.literal(0),
                        v.literal(1),
                        v.literal(2),
                        v.literal(3),
                        v.literal(4),
                        v.literal(5),
                        v.literal(6),
                        v.literal(7),
                      ]),
                      v.description(
                        '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                      ),
                    ),
                  }),
                ),
                v.description('Send follow-up email to attendees.'),
              ),
            ),
            global_dial_in_countries: v.optional(
              v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
            ),
            hd_video: v.pipe(v.optional(v.boolean(), false), v.description('Default to HD video.')),
            host_video: v.optional(
              v.pipe(v.boolean(), v.description('Start video when host joins webinar.')),
            ),
            meeting_authentication: v.optional(
              v.pipe(
                v.boolean(),
                v.description('`true`- Only authenticated users can join Webinar.'),
              ),
            ),
            notify_registrants: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Send notification email to registrants when the host updates a webinar.',
                ),
              ),
            ),
            on_demand: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Make the webinar on-demand'),
            ),
            panelists_invitation_email_notification: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                ),
              ),
            ),
            panelists_video: v.optional(
              v.pipe(v.boolean(), v.description('Start video when panelists join webinar.')),
            ),
            post_webinar_survey: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                ),
              ),
            ),
            practice_session: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Enable practice session.'),
            ),
            question_and_answer: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    allow_anonymous_questions: v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                      ),
                    ),
                    answer_questions: v.pipe(
                      v.picklist(['only', 'all']),
                      v.description(
                        'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                      ),
                    ),
                    attendees_can_comment: v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                      ),
                    ),
                    attendees_can_upvote: v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                      ),
                    ),
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                      ),
                    ),
                  }),
                ),
                v.description(
                  "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                ),
              ),
            ),
            registrants_confirmation_email: v.optional(
              v.pipe(v.boolean(), v.description('Send confirmation email to registrants')),
            ),
            registrants_email_notification: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                ),
              ),
            ),
            registrants_restrict_number: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20000)), 0),
              v.description(
                'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
              ),
            ),
            registration_type: v.pipe(
              v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
              v.description(
                'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
              ),
            ),
            show_share_button: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Show social share buttons on the registration page.'),
              ),
            ),
            survey_url: v.optional(
              v.pipe(v.string(), v.description('Survey url for post webinar survey')),
            ),
          }),
          v.description('Webinar settings.'),
        ),
      ),
      start_time: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
          ),
        ),
      ),
      timezone: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
          ),
        ),
      ),
      topic: v.optional(v.pipe(v.string(), v.description('Webinar topic.'))),
      tracking_fields: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                field: v.pipe(v.string(), v.description('Tracking fields type')),
                value: v.pipe(v.string(), v.description('Tracking fields value')),
              }),
            ),
          ),
          v.description('Tracking fields'),
        ),
      ),
      type: v.pipe(
        v.optional(v.union([v.literal(5), v.literal(6), v.literal(9)]), 5),
        v.description(
          'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
        ),
      ),
    }),
    v.description('Base webinar object for sessions.'),
  ),
  v.metadata({ ref: 'SessionWebinar' }),
)

export type SessionWebinar = v.InferOutput<typeof SessionWebinarSchema>

export const SessionWebinarUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      agenda: v.optional(v.pipe(v.string(), v.description('Webinar description.'))),
      duration: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Webinar duration (minutes). Used for scheduled webinar only.'),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(10)),
          v.description(
            '[Webinar passcode](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords). By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\nIf "**Require a passcode when scheduling new meetings**" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n\n\n\n\n\n\n',
          ),
        ),
      ),
      recurrence: v.optional(
        v.pipe(
          v.object({
            end_date_time: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                ),
              ),
            ),
            end_times: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
              v.description(
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              ),
            ),
            monthly_day: v.pipe(
              v.optional(v.pipe(v.number(), v.integer()), 1),
              v.description(
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              ),
            ),
            monthly_week: v.optional(
              v.pipe(
                v.union([v.literal(-1), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
                v.description(
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                ),
              ),
            ),
            monthly_week_day: v.optional(
              v.pipe(
                v.union([
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                ]),
                v.description(
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                ),
              ),
            ),
            repeat_interval: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                ),
              ),
            ),
            type: v.pipe(
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
              v.description(
                'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
              ),
            ),
            weekly_days: v.pipe(
              v.optional(v.picklist(['1', '2', '3', '4', '5', '6', '7']), '1'),
              v.description(
                'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
              ),
            ),
          }),
          v.description(
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
          ),
        ),
      ),
      settings: v.optional(
        v.intersect([
          v.pipe(
            v.object({
              allow_multiple_devices: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Allow attendees to join from multiple devices.'),
                ),
              ),
              alternative_hosts: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Alternative host emails or IDs. Multiple values separated by comma.',
                  ),
                ),
              ),
              approval_type: v.pipe(
                v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
                v.description(
                  '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                ),
              ),
              attendees_and_panelists_reminder_email_notification: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      enable: v.pipe(
                        v.boolean(),
                        v.description(
                          '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                        ),
                      ),
                      type: v.pipe(
                        v.union([
                          v.literal(0),
                          v.literal(1),
                          v.literal(2),
                          v.literal(3),
                          v.literal(4),
                          v.literal(5),
                          v.literal(6),
                          v.literal(7),
                        ]),
                        v.description(
                          '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Send reminder email to attendees and panelists.'),
                ),
              ),
              audio: v.pipe(
                v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
                v.description(
                  'Determine how participants can join the audio portion of the webinar.',
                ),
              ),
              authentication_domains: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                  ),
                ),
              ),
              authentication_name: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                  ),
                ),
              ),
              authentication_option: v.optional(
                v.pipe(v.string(), v.description('Webinar authentication option id.')),
              ),
              auto_recording: v.pipe(
                v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
                v.description(
                  'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                ),
              ),
              close_registration: v.optional(
                v.pipe(v.boolean(), v.description('Close registration after event date.')),
              ),
              contact_email: v.optional(
                v.pipe(v.string(), v.description('Contact email for registration')),
              ),
              contact_name: v.optional(
                v.pipe(v.string(), v.description('Contact name for registration')),
              ),
              email_language: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                  ),
                ),
              ),
              enforce_login: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                  ),
                ),
              ),
              enforce_login_domains: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                  ),
                ),
              ),
              follow_up_absentees_email_notification: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      enable: v.pipe(
                        v.boolean(),
                        v.description(
                          '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                        ),
                      ),
                      type: v.pipe(
                        v.union([
                          v.literal(0),
                          v.literal(1),
                          v.literal(2),
                          v.literal(3),
                          v.literal(4),
                          v.literal(5),
                          v.literal(6),
                          v.literal(7),
                        ]),
                        v.description(
                          '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Send follow-up email to absentees.'),
                ),
              ),
              follow_up_attendees_email_notification: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      enable: v.pipe(
                        v.boolean(),
                        v.description(
                          '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                        ),
                      ),
                      type: v.pipe(
                        v.union([
                          v.literal(0),
                          v.literal(1),
                          v.literal(2),
                          v.literal(3),
                          v.literal(4),
                          v.literal(5),
                          v.literal(6),
                          v.literal(7),
                        ]),
                        v.description(
                          '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Send follow-up email to attendees.'),
                ),
              ),
              global_dial_in_countries: v.optional(
                v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
              ),
              hd_video: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Default to HD video.'),
              ),
              host_video: v.optional(
                v.pipe(v.boolean(), v.description('Start video when host joins webinar.')),
              ),
              meeting_authentication: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('`true`- Only authenticated users can join Webinar.'),
                ),
              ),
              notify_registrants: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Send notification email to registrants when the host updates a webinar.',
                  ),
                ),
              ),
              on_demand: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Make the webinar on-demand'),
              ),
              panelists_invitation_email_notification: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                  ),
                ),
              ),
              panelists_video: v.optional(
                v.pipe(v.boolean(), v.description('Start video when panelists join webinar.')),
              ),
              post_webinar_survey: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                  ),
                ),
              ),
              practice_session: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Enable practice session.'),
              ),
              question_and_answer: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      allow_anonymous_questions: v.pipe(
                        v.boolean(),
                        v.description(
                          '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                        ),
                      ),
                      answer_questions: v.pipe(
                        v.picklist(['only', 'all']),
                        v.description(
                          'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                        ),
                      ),
                      attendees_can_comment: v.pipe(
                        v.boolean(),
                        v.description(
                          '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                        ),
                      ),
                      attendees_can_upvote: v.pipe(
                        v.boolean(),
                        v.description(
                          '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                        ),
                      ),
                      enable: v.pipe(
                        v.boolean(),
                        v.description(
                          "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                  ),
                ),
              ),
              registrants_confirmation_email: v.optional(
                v.pipe(v.boolean(), v.description('Send confirmation email to registrants')),
              ),
              registrants_email_notification: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                  ),
                ),
              ),
              registrants_restrict_number: v.pipe(
                v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20000)), 0),
                v.description(
                  'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                ),
              ),
              registration_type: v.pipe(
                v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
                v.description(
                  'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                ),
              ),
              show_share_button: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Show social share buttons on the registration page.'),
                ),
              ),
              survey_url: v.optional(
                v.pipe(v.string(), v.description('Survey url for post webinar survey')),
              ),
            }),
            v.description('Webinar settings.'),
          ),
          v.partial(
            v.object({
              registrants_confirmation_email: v.pipe(
                v.boolean(),
                v.description('Send confirmation email to registrants.'),
              ),
            }),
          ),
        ]),
      ),
      start_time: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Webinar start time, in the format \"yyyy-MM-dd'T'HH:mm:ss'Z'.\" Should be in GMT time. In the format \"yyyy-MM-dd'T'HH:mm:ss.\" This should be in local time and the timezone should be specified. Only used for scheduled webinars and recurring webinars with a fixed time.",
          ),
        ),
      ),
      timezone: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
          ),
        ),
      ),
      topic: v.optional(v.pipe(v.string(), v.description('Webinar topic.'))),
      tracking_fields: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                field: v.pipe(v.string(), v.description('Tracking fields type')),
                value: v.pipe(v.string(), v.description('Tracking fields value')),
              }),
            ),
          ),
          v.description('Tracking fields'),
        ),
      ),
      type: v.pipe(
        v.optional(v.union([v.literal(5), v.literal(6), v.literal(9)]), 5),
        v.description(
          'Webinar Types:<br>`5` - webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
        ),
      ),
    }),
    v.description('Base webinar object for sessions.'),
  ),
  v.metadata({ ref: 'SessionWebinarUpdate' }),
)

export type SessionWebinarUpdate = v.InferOutput<typeof SessionWebinarUpdateSchema>

export const SettingsUpdateTelephonySchema = v.pipe(
  v.object({
    audio_conference_info: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(2048)), ''),
      v.description('Third party audio conference info.'),
    ),
    show_international_numbers_link: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Show the international numbers link on the invitation email.'),
      ),
    ),
    telephony_regions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            selection_values: v.pipe(
              v.array(v.string()),
              v.description(
                'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
              ),
            ),
          }),
        ),
        v.description(
          'Indicates where most of the participants call into or call from duriing a meeting.',
        ),
      ),
    ),
    third_party_audio: v.optional(
      v.pipe(v.boolean(), v.description('Third party audio conference.')),
    ),
  }),
  v.metadata({ ref: 'SettingsUpdateTelephony' }),
)

export type SettingsUpdateTelephony = v.InferOutput<typeof SettingsUpdateTelephonySchema>

export const TSPSchema = v.pipe(
  v.pipe(
    v.object({
      conference_code: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
        v.description('Conference code: numeric value, length is less than 16.'),
      ),
      dial_in_numbers: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                code: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(6)),
                  v.description('Country code.'),
                ),
                country_label: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(10)),
                  v.description('Country Label, if passed, will display in place of code.'),
                ),
                number: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
                  v.description('Dial-in number: length is less than 16.'),
                ),
                type: v.pipe(
                  v.picklist(['toll', 'tollfree', 'media_link']),
                  v.description(
                    'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
                  ),
                ),
              }),
            ),
          ),
          v.description('List of dial in numbers.'),
        ),
      ),
      leader_pin: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
        v.description('Leader PIN: numeric value, length is less than 16.'),
      ),
      tsp_bridge: v.optional(
        v.pipe(v.picklist(['US_TSP_TB', 'EU_TSP_TB']), v.description('Telephony bridge')),
      ),
    }),
    v.description('List of TSP accounts.'),
  ),
  v.metadata({ ref: 'TSP' }),
)

export type TSP = v.InferOutput<typeof TSPSchema>

export const TrackingFieldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        field: v.pipe(v.string(), v.description('Label/ Name for the tracking field.')),
        recommended_values: v.pipe(
          v.array(v.string()),
          v.description('Array of recommended values'),
        ),
        required: v.pipe(v.boolean(), v.description('Tracking Field Required')),
        visible: v.pipe(v.boolean(), v.description('Tracking Field Visible')),
      }),
    ),
    v.description('Tracking Field'),
  ),
  v.metadata({ ref: 'TrackingField' }),
)

export type TrackingField = v.InferOutput<typeof TrackingFieldSchema>

export const TrackingFieldListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_records: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of all records available across pages'),
        ),
        tracking_fields: v.pipe(
          v.array(
            v.intersect([
              v.partial(
                v.object({ id: v.pipe(v.string(), v.description('ID of Tracking Field')) }),
              ),
              v.pipe(
                v.partial(
                  v.object({
                    field: v.pipe(v.string(), v.description('Label/ Name for the tracking field.')),
                    recommended_values: v.pipe(
                      v.array(v.string()),
                      v.description('Array of recommended values'),
                    ),
                    required: v.pipe(v.boolean(), v.description('Tracking Field Required')),
                    visible: v.pipe(v.boolean(), v.description('Tracking Field Visible')),
                  }),
                ),
                v.description('Tracking Field'),
              ),
            ]),
          ),
          v.description('Array of Tracking Fields'),
        ),
      }),
    ),
    v.description('Tracking Field List'),
  ),
  v.metadata({ ref: 'TrackingFieldList' }),
)

export type TrackingFieldList = v.InferOutput<typeof TrackingFieldListSchema>

export const UserSchema = v.pipe(
  v.pipe(
    v.object({
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('User create time.'),
        ),
      ),
      dept: v.optional(v.pipe(v.string(), v.description('Department.'))),
      email: v.pipe(
        v.optional(v.string(), 'john.doe@email.com'),
        v.description("User's email address."),
      ),
      first_name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description("User's first name.")),
      ),
      last_client_version: v.optional(
        v.pipe(v.string(), v.description('User last login client version.')),
      ),
      last_login_time: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('User last login time.'),
        ),
      ),
      last_name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description("User's last name.")),
      ),
      pmi: v.optional(
        v.pipe(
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
          v.description('Personal meeting ID.'),
        ),
      ),
      role_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "User's [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) name.",
          ),
        ),
      ),
      timezone: v.optional(v.pipe(v.string(), v.description('The time zone of the user.'))),
      type: v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(99)]),
        v.description(
          "User's plan type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).",
        ),
      ),
      use_pmi: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Use Personal Meeting ID for instant meetings.'),
      ),
    }),
    v.description('The user object represents a specific user on Zoom.'),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserAssistantsListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        assistants: v.pipe(
          v.array(
            v.partial(
              v.object({
                email: v.pipe(v.string(), v.description("Assistant's email address.")),
                id: v.pipe(v.string(), v.description("Assistant's user ID.")),
              }),
            ),
          ),
          v.description("List of User's assistants."),
        ),
      }),
    ),
    v.description("List of user's assistants."),
  ),
  v.metadata({ ref: 'UserAssistantsList' }),
)

export type UserAssistantsList = v.InferOutput<typeof UserAssistantsListSchema>

export const UserListSchema = v.pipe(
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
              v.description('The total number of all the records available across pages.'),
            ),
          ),
        }),
        v.description('Pagination Object.'),
      ),
      v.partial(
        v.object({
          users: v.pipe(
            v.array(
              v.intersect([
                v.partial(v.object({ id: v.pipe(v.string(), v.description('User ID.')) })),
                v.pipe(
                  v.object({
                    created_at: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('User create time.'),
                      ),
                    ),
                    dept: v.optional(v.pipe(v.string(), v.description('Department.'))),
                    email: v.pipe(
                      v.optional(v.string(), 'john.doe@email.com'),
                      v.description("User's email address."),
                    ),
                    first_name: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(64)),
                        v.description("User's first name."),
                      ),
                    ),
                    last_client_version: v.optional(
                      v.pipe(v.string(), v.description('User last login client version.')),
                    ),
                    last_login_time: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('User last login time.'),
                      ),
                    ),
                    last_name: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(64)),
                        v.description("User's last name."),
                      ),
                    ),
                    pmi: v.optional(
                      v.pipe(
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
                        v.description('Personal meeting ID.'),
                      ),
                    ),
                    role_name: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          "User's [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) name.",
                        ),
                      ),
                    ),
                    timezone: v.optional(
                      v.pipe(v.string(), v.description('The time zone of the user.')),
                    ),
                    type: v.pipe(
                      v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(99)]),
                      v.description(
                        "User's plan type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).",
                      ),
                    ),
                    use_pmi: v.pipe(
                      v.optional(v.boolean(), false),
                      v.description('Use Personal Meeting ID for instant meetings.'),
                    ),
                  }),
                  v.description('The user object represents a specific user on Zoom.'),
                ),
                v.partial(
                  v.object({ group_ids: v.array(v.string()), im_group_ids: v.array(v.string()) }),
                ),
              ]),
            ),
            v.description('List of user objects.'),
          ),
        }),
      ),
    ]),
    v.description('List of users.'),
  ),
  v.metadata({ ref: 'UserList' }),
)

export type UserList = v.InferOutput<typeof UserListSchema>

export const UserPermissionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        permissions: v.pipe(v.array(v.string()), v.description('List of user permissions.')),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'UserPermissions' }),
)

export type UserPermissions = v.InferOutput<typeof UserPermissionsSchema>

export const UserSchedulersListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        schedulers: v.pipe(
          v.array(
            v.partial(
              v.object({
                email: v.pipe(v.string(), v.description('Email address of the scheduler.')),
                id: v.pipe(
                  v.string(),
                  v.description('Unique Identifier (User ID) of the Scheduler.'),
                ),
                pmi: v.pipe(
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
                  v.description('PMI of the meeting host in long (int64) format.'),
                ),
              }),
            ),
          ),
          v.description('List of users for whom the current user can schedule meetings.'),
        ),
      }),
    ),
    v.description("List of user's schedulers."),
  ),
  v.metadata({ ref: 'UserSchedulersList' }),
)

export type UserSchedulersList = v.InferOutput<typeof UserSchedulersListSchema>

export const UserSettingsSchema = v.pipe(
  v.partial(
    v.object({
      email_notification: v.pipe(
        v.object({
          alternative_host_reminder: v.pipe(
            v.optional(v.boolean(), false),
            v.description('When an alternative host is set or removed from a meeting.'),
          ),
          cancel_meeting_reminder: v.pipe(
            v.optional(v.boolean(), false),
            v.description('When a meeting is cancelled.'),
          ),
          jbh_reminder: v.pipe(
            v.optional(v.boolean(), false),
            v.description('When attendees join meeting before host.'),
          ),
          schedule_for_reminder: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
            ),
          ),
        }),
        v.description(''),
      ),
      feature: v.pipe(
        v.partial(
          v.object({
            cn_meeting: v.pipe(v.boolean(), v.description('Host meeting in China.')),
            in_meeting: v.pipe(v.boolean(), v.description('Host meeting in India.')),
            large_meeting: v.pipe(v.boolean(), v.description('Large meeting feature.')),
            large_meeting_capacity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Large meeting capacity: can be 500 or 1000, depending on if the user has a large meeting capacity plan subscription or not.',
              ),
            ),
            meeting_capacity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('User’s meeting capacity.'),
            ),
            webinar: v.pipe(v.boolean(), v.description('Webinar feature.')),
            webinar_capacity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Webinar capacity: can be 100, 500, 1000, 3000, 5000 or 10000, depending on if the user has a webinar capacity plan subscription or not.',
              ),
            ),
            zoom_phone: v.pipe(v.boolean(), v.description('Zoom phone feature.')),
          }),
        ),
        v.description(''),
      ),
      in_meeting: v.pipe(
        v.object({
          allow_live_streaming: v.optional(
            v.pipe(v.boolean(), v.description('Allow live streaming.')),
          ),
          annotation: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Allow participants to use annotation tools.'),
          ),
          attendee_on_hold: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
            ),
          ),
          auto_saving_chat: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Auto save all in-meeting chats.'),
          ),
          breakout_room: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Allow host to split meeting participants into separate breakout rooms.'),
          ),
          chat: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Enable chat during meeting for all participants.'),
          ),
          closed_caption: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Enable closed captions.'),
          ),
          co_host: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Allow the host to add co-hosts.'),
          ),
          custom_data_center_regions: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
              ),
            ),
          ),
          custom_live_streaming_service: v.optional(
            v.pipe(v.boolean(), v.description('Allow custom live streaming.')),
          ),
          custom_service_instructions: v.optional(
            v.pipe(v.string(), v.description('Custom service instructions.')),
          ),
          data_center_regions: v.optional(
            v.pipe(
              v.union([
                v.literal('HK'),
                v.literal('AU'),
                v.literal('IN'),
                v.literal('TY'),
                v.literal('CN'),
                v.literal('US'),
                v.literal('CA'),
                v.literal('DE'),
                v.literal('NL'),
                v.literal('LA'),
              ]),
              v.description(
                'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
              ),
            ),
          ),
          e2e_encryption: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
              ),
            ),
          ),
          entry_exit_chime: v.pipe(
            v.optional(v.picklist(['host', 'all', 'none']), 'all'),
            v.description(
              'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
            ),
          ),
          far_end_camera_control: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Allow another user to take control of the camera.'),
          ),
          feedback: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Enable option to send feedback to Zoom at the end of the meeting.'),
          ),
          file_transfer: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
              ),
            ),
          ),
          group_hd: v.pipe(v.optional(v.boolean(), false), v.description('Enable group HD video.')),
          non_verbal_feedback: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Enable non-verbal feedback through screens.'),
          ),
          polling: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Add polls to the meeting controls.'),
          ),
          private_chat: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Enable 1:1 private chat between participants during meetings.'),
          ),
          record_play_voice: v.optional(
            v.pipe(v.boolean(), v.description('Record and play their own voice.')),
          ),
          remote_control: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Enable remote control during screensharing.'),
          ),
          remote_support: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Allow host to provide 1:1 remote support to a participant.'),
          ),
          request_permission_to_unmute: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
              ),
            ),
          ),
          screen_sharing: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Allow host and participants to share their screen or content during meetings\n',
              ),
            ),
          ),
          share_dual_camera: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Share dual camera (deprecated).'),
          ),
          show_meeting_control_toolbar: v.optional(
            v.pipe(v.boolean(), v.description('Always show meeting controls during a meeting.')),
          ),
          virtual_background: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Enable virtual background.'),
          ),
          virtual_background_settings: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  allow_upload_custom: v.pipe(
                    v.boolean(),
                    v.description('Allow user to upload custom backgrounds.'),
                  ),
                  allow_videos: v.pipe(
                    v.boolean(),
                    v.description('Allow use of videos for virtual backgrounds.'),
                  ),
                  enable: v.pipe(v.boolean(), v.description('Enable virtual background.')),
                  files: v.array(
                    v.partial(
                      v.object({
                        id: v.pipe(v.string(), v.description('Unique identifier of the file.')),
                        is_default: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether or not this file is the default virtual background file.',
                          ),
                        ),
                        name: v.pipe(v.string(), v.description('File name.')),
                        size: v.pipe(v.string(), v.description('File size.')),
                        type: v.pipe(v.string(), v.description('File type.')),
                      }),
                    ),
                  ),
                }),
              ),
              v.description('Settings to manage virtual background.'),
            ),
          ),
          waiting_room: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Enable Waiting room - if enabled, attendees can only join after host approves.',
            ),
          ),
          who_can_share_screen: v.optional(
            v.pipe(
              v.picklist(['host', 'all']),
              v.description(
                'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              ),
            ),
          ),
          who_can_share_screen_when_someone_is_sharing: v.optional(
            v.pipe(
              v.picklist(['host', 'all']),
              v.description(
                'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              ),
            ),
          ),
          workplace_by_facebook: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Allow livestreaming by host through Workplace by Facebook.'),
            ),
          ),
        }),
        v.description(''),
      ),
      profile: v.partial(
        v.object({
          recording_storage_location: v.partial(
            v.object({
              allowed_values: v.pipe(
                v.array(v.string()),
                v.description(
                  'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                ),
              ),
              value: v.pipe(v.string(), v.description('Abbreviated country code.')),
            }),
          ),
        }),
      ),
      recording: v.pipe(
        v.object({
          ask_host_to_confirm_disclaimer: v.optional(
            v.pipe(v.boolean(), v.description('Ask host to confirm the disclaimer.')),
          ),
          ask_participants_to_consent_disclaimer: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
              ),
            ),
          ),
          auto_delete_cmr: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Auto delete cloud recordings.'),
          ),
          auto_delete_cmr_days: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(60)),
              v.description('A specified number of days of auto delete cloud recordings.'),
            ),
          ),
          auto_recording: v.pipe(
            v.optional(v.picklist(['local', 'cloud', 'none']), 'local'),
            v.description(
              'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
            ),
          ),
          cloud_recording: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Cloud recording.'),
          ),
          host_pause_stop_recording: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Host can pause/stop the auto recording in the cloud.'),
          ),
          ip_address_access_control: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  enable: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                    ),
                  ),
                  ip_addresses_or_ranges: v.pipe(
                    v.string(),
                    v.description(
                      'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                    ),
                  ),
                }),
              ),
              v.description(
                'Setting to allow cloud recording access only from specific IP address ranges.\n',
              ),
            ),
          ),
          local_recording: v.optional(v.pipe(v.boolean(), v.description('Local recording.'))),
          record_audio_file: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Record an audio only file.'),
          ),
          record_gallery_view: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Record the gallery view.'),
          ),
          record_speaker_view: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Record the active speaker view.'),
          ),
          recording_audio_transcript: v.optional(
            v.pipe(v.boolean(), v.description('Audio transcript.')),
          ),
          recording_disclaimer: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Show a disclaimer to participants before a recording starts\n'),
            ),
          ),
          recording_password_requirement: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  have_letter: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                    ),
                  ),
                  have_number: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                    ),
                  ),
                  have_special_character: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                    ),
                  ),
                  length: v.pipe(
                    v.pipe(v.number(), v.integer(), v.maxValue(10)),
                    v.description('Minimum required length for the passcode.'),
                  ),
                  only_allow_numeric: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not passcode must contain only numeric characters.',
                    ),
                  ),
                }),
              ),
              v.description(
                'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
              ),
            ),
          ),
          save_chat_text: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Save chat text from the meeting.'),
          ),
          show_timestamp: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Show timestamp on video.'),
          ),
        }),
        v.description(''),
      ),
      schedule_meeting: v.pipe(
        v.object({
          audio_type: v.pipe(
            v.optional(v.picklist(['both', 'telephony', 'voip', 'thirdParty']), 'voip'),
            v.description(
              'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
            ),
          ),
          default_password_for_scheduled_meetings: v.optional(
            v.pipe(v.string(), v.description('Passcode for already scheduled meetings\n')),
          ),
          embed_password_in_join_link: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
              ),
            ),
          ),
          force_pmi_jbh_password: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Require a passcode for personal meetings if attendees can join before host.',
              ),
            ),
          ),
          host_video: v.optional(
            v.pipe(v.boolean(), v.description('Start meetings with host video on.')),
          ),
          join_before_host: v.optional(
            v.pipe(v.boolean(), v.description('Join the meeting before host arrives.')),
          ),
          meeting_password_requirement: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  consecutive_characters_length: v.union([
                    v.literal(0),
                    v.literal(4),
                    v.literal(5),
                    v.literal(6),
                    v.literal(7),
                    v.literal(8),
                  ]),
                  have_letter: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                    ),
                  ),
                  have_number: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                    ),
                  ),
                  have_special_character: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                    ),
                  ),
                  have_upper_and_lower_characters: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                    ),
                  ),
                  length: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The minimum length that the meeting/webinar passcode needs to have.',
                    ),
                  ),
                  only_allow_numeric: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the passcode must only contain numbers and no other characters.',
                    ),
                  ),
                  weak_enhance_detection: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, users will be informed if the provided passcode is weak.',
                    ),
                  ),
                }),
              ),
              v.description(
                'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
              ),
            ),
          ),
          participants_video: v.optional(
            v.pipe(v.boolean(), v.description('Start meetings with participants video on.')),
          ),
          personal_meeting: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
              ),
            ),
          ),
          pmi_password: v.optional(v.pipe(v.string(), v.description('PMI passcode\n'))),
          pstn_password_protected: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Generate and require passcode for participants joining by phone.'),
            ),
          ),
          require_password_for_instant_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              ),
            ),
          ),
          require_password_for_pmi_meetings: v.optional(
            v.pipe(
              v.picklist(['jbh_only', 'all', 'none']),
              v.description(
                'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              ),
            ),
          ),
          require_password_for_scheduled_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Require a passcode for meetings which have already been scheduled\n'),
            ),
          ),
          require_password_for_scheduling_new_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              ),
            ),
          ),
          use_pmi_for_instant_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Use Personal Meeting ID (PMI) when starting an instant meeting\n'),
            ),
          ),
          use_pmi_for_scheduled_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Use Personal Meeting ID (PMI) when scheduling a meeting\n'),
            ),
          ),
        }),
        v.description(''),
      ),
      telephony: v.object({
        audio_conference_info: v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(2048)), ''),
          v.description('Third party audio conference info.'),
        ),
        show_international_numbers_link: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Show the international numbers link on the invitation email.'),
          ),
        ),
        telephony_regions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                allowed_values: v.pipe(
                  v.array(v.string()),
                  v.description('Telephony region options provided by Zoom to select from.'),
                ),
                selection_values: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                  ),
                ),
              }),
            ),
            v.description(
              'Indicates where most of the participants call into or call from duriing a meeting.',
            ),
          ),
        ),
        third_party_audio: v.optional(
          v.pipe(v.boolean(), v.description('Third party audio conference.')),
        ),
      }),
      tsp: v.pipe(
        v.partial(
          v.object({
            call_out: v.pipe(v.boolean(), v.description('Call Out')),
            call_out_countries: v.pipe(
              v.array(v.any()),
              v.description('Call Out Countries/Regions'),
            ),
            show_international_numbers_link: v.pipe(
              v.boolean(),
              v.description('Show international numbers link on the invitation email'),
            ),
          }),
        ),
        v.description('Account Settings: TSP.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UserSettings' }),
)

export type UserSettings = v.InferOutput<typeof UserSettingsSchema>

export const UserSettingsEmailNotificationSchema = v.pipe(
  v.pipe(
    v.object({
      alternative_host_reminder: v.pipe(
        v.optional(v.boolean(), false),
        v.description('When an alternative host is set or removed from a meeting.'),
      ),
      cancel_meeting_reminder: v.pipe(
        v.optional(v.boolean(), false),
        v.description('When a meeting is cancelled.'),
      ),
      jbh_reminder: v.pipe(
        v.optional(v.boolean(), false),
        v.description('When attendees join meeting before host.'),
      ),
      schedule_for_reminder: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
        ),
      ),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'UserSettingsEmailNotification' }),
)

export type UserSettingsEmailNotification = v.InferOutput<
  typeof UserSettingsEmailNotificationSchema
>

export const UserSettingsFeatureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cn_meeting: v.pipe(v.boolean(), v.description('Host meeting in China.')),
        in_meeting: v.pipe(v.boolean(), v.description('Host meeting in India.')),
        large_meeting: v.pipe(v.boolean(), v.description('Large meeting feature.')),
        large_meeting_capacity: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Large meeting capacity: can be 500 or 1000, depending on if the user has a large meeting capacity plan subscription or not.',
          ),
        ),
        meeting_capacity: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('User’s meeting capacity.'),
        ),
        webinar: v.pipe(v.boolean(), v.description('Webinar feature.')),
        webinar_capacity: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Webinar capacity: can be 100, 500, 1000, 3000, 5000 or 10000, depending on if the user has a webinar capacity plan subscription or not.',
          ),
        ),
        zoom_phone: v.pipe(v.boolean(), v.description('Zoom phone feature.')),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'UserSettingsFeature' }),
)

export type UserSettingsFeature = v.InferOutput<typeof UserSettingsFeatureSchema>

export const UserSettingsFeatureUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        large_meeting: v.pipe(
          v.boolean(),
          v.description(
            'Enable [large meeting](https://support.zoom.us/hc/en-us/articles/201362823-What-is-a-Large-Meeting-) feature for the user.',
          ),
        ),
        large_meeting_capacity: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Set the meeting capacity for the user if the user has **Large meeting** feature enabled. The value for the field can be either 500 or 1000.',
          ),
        ),
        meeting_capacity: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Set a user's meeting capacity. User’s meeting capacity denotes the maximum number of participants that can join a meeting scheduled by the user.",
          ),
        ),
        webinar: v.pipe(v.boolean(), v.description('Enable Webinar feature for the user.')),
        webinar_capacity: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Set the Webinar capacity for a user who has the Webinar feature enabled. The value of this field can be 100, 500, 1000, 3000, 5000 or 10000.',
          ),
        ),
        zoom_phone: v.pipe(v.boolean(), v.description('Zoom phone feature.')),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'UserSettingsFeatureUpdate' }),
)

export type UserSettingsFeatureUpdate = v.InferOutput<typeof UserSettingsFeatureUpdateSchema>

export const UserSettingsInMeetingSchema = v.pipe(
  v.pipe(
    v.object({
      allow_live_streaming: v.optional(v.pipe(v.boolean(), v.description('Allow live streaming.'))),
      annotation: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Allow participants to use annotation tools.'),
      ),
      attendee_on_hold: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
        ),
      ),
      auto_saving_chat: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Auto save all in-meeting chats.'),
      ),
      breakout_room: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Allow host to split meeting participants into separate breakout rooms.'),
      ),
      chat: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Enable chat during meeting for all participants.'),
      ),
      closed_caption: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Enable closed captions.'),
      ),
      co_host: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Allow the host to add co-hosts.'),
      ),
      custom_data_center_regions: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
          ),
        ),
      ),
      custom_live_streaming_service: v.optional(
        v.pipe(v.boolean(), v.description('Allow custom live streaming.')),
      ),
      custom_service_instructions: v.optional(
        v.pipe(v.string(), v.description('Custom service instructions.')),
      ),
      data_center_regions: v.optional(
        v.pipe(
          v.union([
            v.literal('HK'),
            v.literal('AU'),
            v.literal('IN'),
            v.literal('TY'),
            v.literal('CN'),
            v.literal('US'),
            v.literal('CA'),
            v.literal('DE'),
            v.literal('NL'),
            v.literal('LA'),
          ]),
          v.description(
            'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
          ),
        ),
      ),
      e2e_encryption: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
          ),
        ),
      ),
      entry_exit_chime: v.pipe(
        v.optional(v.picklist(['host', 'all', 'none']), 'all'),
        v.description(
          'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
        ),
      ),
      far_end_camera_control: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Allow another user to take control of the camera.'),
      ),
      feedback: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Enable option to send feedback to Zoom at the end of the meeting.'),
      ),
      file_transfer: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
          ),
        ),
      ),
      group_hd: v.pipe(v.optional(v.boolean(), false), v.description('Enable group HD video.')),
      non_verbal_feedback: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Enable non-verbal feedback through screens.'),
      ),
      polling: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Add polls to the meeting controls.'),
      ),
      private_chat: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Enable 1:1 private chat between participants during meetings.'),
      ),
      record_play_voice: v.optional(
        v.pipe(v.boolean(), v.description('Record and play their own voice.')),
      ),
      remote_control: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Enable remote control during screensharing.'),
      ),
      remote_support: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Allow host to provide 1:1 remote support to a participant.'),
      ),
      request_permission_to_unmute: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
          ),
        ),
      ),
      screen_sharing: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Allow host and participants to share their screen or content during meetings\n',
          ),
        ),
      ),
      share_dual_camera: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Share dual camera (deprecated).'),
      ),
      show_meeting_control_toolbar: v.optional(
        v.pipe(v.boolean(), v.description('Always show meeting controls during a meeting.')),
      ),
      virtual_background: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Enable virtual background.'),
      ),
      virtual_background_settings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              allow_upload_custom: v.pipe(
                v.boolean(),
                v.description('Allow user to upload custom backgrounds.'),
              ),
              allow_videos: v.pipe(
                v.boolean(),
                v.description('Allow use of videos for virtual backgrounds.'),
              ),
              enable: v.pipe(v.boolean(), v.description('Enable virtual background.')),
              files: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('Unique identifier of the file.')),
                    is_default: v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicates whether or not this file is the default virtual background file.',
                      ),
                    ),
                    name: v.pipe(v.string(), v.description('File name.')),
                    size: v.pipe(v.string(), v.description('File size.')),
                    type: v.pipe(v.string(), v.description('File type.')),
                  }),
                ),
              ),
            }),
          ),
          v.description('Settings to manage virtual background.'),
        ),
      ),
      waiting_room: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Enable Waiting room - if enabled, attendees can only join after host approves.',
        ),
      ),
      who_can_share_screen: v.optional(
        v.pipe(
          v.picklist(['host', 'all']),
          v.description(
            'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
          ),
        ),
      ),
      who_can_share_screen_when_someone_is_sharing: v.optional(
        v.pipe(
          v.picklist(['host', 'all']),
          v.description(
            'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
          ),
        ),
      ),
      workplace_by_facebook: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Allow livestreaming by host through Workplace by Facebook.'),
        ),
      ),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'UserSettingsInMeeting' }),
)

export type UserSettingsInMeeting = v.InferOutput<typeof UserSettingsInMeetingSchema>

export const UserSettingsRecordingSchema = v.pipe(
  v.pipe(
    v.object({
      ask_host_to_confirm_disclaimer: v.optional(
        v.pipe(v.boolean(), v.description('Ask host to confirm the disclaimer.')),
      ),
      ask_participants_to_consent_disclaimer: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
          ),
        ),
      ),
      auto_delete_cmr: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Auto delete cloud recordings.'),
      ),
      auto_delete_cmr_days: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(60)),
          v.description('A specified number of days of auto delete cloud recordings.'),
        ),
      ),
      auto_recording: v.pipe(
        v.optional(v.picklist(['local', 'cloud', 'none']), 'local'),
        v.description(
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
        ),
      ),
      cloud_recording: v.pipe(v.optional(v.boolean(), false), v.description('Cloud recording.')),
      host_pause_stop_recording: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Host can pause/stop the auto recording in the cloud.'),
      ),
      ip_address_access_control: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enable: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                ),
              ),
              ip_addresses_or_ranges: v.pipe(
                v.string(),
                v.description(
                  'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                ),
              ),
            }),
          ),
          v.description(
            'Setting to allow cloud recording access only from specific IP address ranges.\n',
          ),
        ),
      ),
      local_recording: v.optional(v.pipe(v.boolean(), v.description('Local recording.'))),
      record_audio_file: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Record an audio only file.'),
      ),
      record_gallery_view: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Record the gallery view.'),
      ),
      record_speaker_view: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Record the active speaker view.'),
      ),
      recording_audio_transcript: v.optional(
        v.pipe(v.boolean(), v.description('Audio transcript.')),
      ),
      recording_disclaimer: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Show a disclaimer to participants before a recording starts\n'),
        ),
      ),
      recording_password_requirement: v.optional(
        v.pipe(
          v.partial(
            v.object({
              have_letter: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                ),
              ),
              have_number: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                ),
              ),
              have_special_character: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                ),
              ),
              length: v.pipe(
                v.pipe(v.number(), v.integer(), v.maxValue(10)),
                v.description('Minimum required length for the passcode.'),
              ),
              only_allow_numeric: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether or not passcode must contain only numeric characters.',
                ),
              ),
            }),
          ),
          v.description(
            'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
          ),
        ),
      ),
      save_chat_text: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Save chat text from the meeting.'),
      ),
      show_timestamp: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Show timestamp on video.'),
      ),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'UserSettingsRecording' }),
)

export type UserSettingsRecording = v.InferOutput<typeof UserSettingsRecordingSchema>

export const UserSettingsScheduleMeetingSchema = v.pipe(
  v.pipe(
    v.object({
      audio_type: v.pipe(
        v.optional(v.picklist(['both', 'telephony', 'voip', 'thirdParty']), 'voip'),
        v.description(
          'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
        ),
      ),
      default_password_for_scheduled_meetings: v.optional(
        v.pipe(v.string(), v.description('Passcode for already scheduled meetings\n')),
      ),
      embed_password_in_join_link: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
          ),
        ),
      ),
      force_pmi_jbh_password: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Require a passcode for personal meetings if attendees can join before host.',
          ),
        ),
      ),
      host_video: v.optional(
        v.pipe(v.boolean(), v.description('Start meetings with host video on.')),
      ),
      join_before_host: v.optional(
        v.pipe(v.boolean(), v.description('Join the meeting before host arrives.')),
      ),
      meeting_password_requirement: v.optional(
        v.pipe(
          v.partial(
            v.object({
              consecutive_characters_length: v.union([
                v.literal(0),
                v.literal(4),
                v.literal(5),
                v.literal(6),
                v.literal(7),
                v.literal(8),
              ]),
              have_letter: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                ),
              ),
              have_number: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                ),
              ),
              have_special_character: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                ),
              ),
              have_upper_and_lower_characters: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                ),
              ),
              length: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The minimum length that the meeting/webinar passcode needs to have.',
                ),
              ),
              only_allow_numeric: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, the passcode must only contain numbers and no other characters.',
                ),
              ),
              weak_enhance_detection: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, users will be informed if the provided passcode is weak.',
                ),
              ),
            }),
          ),
          v.description(
            'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
          ),
        ),
      ),
      participants_video: v.optional(
        v.pipe(v.boolean(), v.description('Start meetings with participants video on.')),
      ),
      personal_meeting: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
          ),
        ),
      ),
      pmi_password: v.optional(v.pipe(v.string(), v.description('PMI passcode\n'))),
      pstn_password_protected: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Generate and require passcode for participants joining by phone.'),
        ),
      ),
      require_password_for_instant_meetings: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
          ),
        ),
      ),
      require_password_for_pmi_meetings: v.optional(
        v.pipe(
          v.picklist(['jbh_only', 'all', 'none']),
          v.description(
            'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
          ),
        ),
      ),
      require_password_for_scheduled_meetings: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Require a passcode for meetings which have already been scheduled\n'),
        ),
      ),
      require_password_for_scheduling_new_meetings: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
          ),
        ),
      ),
      use_pmi_for_instant_meetings: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Use Personal Meeting ID (PMI) when starting an instant meeting\n'),
        ),
      ),
      use_pmi_for_scheduled_meetings: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Use Personal Meeting ID (PMI) when scheduling a meeting\n'),
        ),
      ),
    }),
    v.description(''),
  ),
  v.metadata({ ref: 'UserSettingsScheduleMeeting' }),
)

export type UserSettingsScheduleMeeting = v.InferOutput<typeof UserSettingsScheduleMeetingSchema>

export const UserSettingsTSPSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        call_out: v.pipe(v.boolean(), v.description('Call Out')),
        call_out_countries: v.pipe(v.array(v.any()), v.description('Call Out Countries/Regions')),
        show_international_numbers_link: v.pipe(
          v.boolean(),
          v.description('Show international numbers link on the invitation email'),
        ),
      }),
    ),
    v.description('Account Settings: TSP.'),
  ),
  v.metadata({ ref: 'UserSettingsTSP' }),
)

export type UserSettingsTSP = v.InferOutput<typeof UserSettingsTSPSchema>

export const UserSettingsTelephonySchema = v.pipe(
  v.object({
    audio_conference_info: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(2048)), ''),
      v.description('Third party audio conference info.'),
    ),
    show_international_numbers_link: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Show the international numbers link on the invitation email.'),
      ),
    ),
    telephony_regions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            allowed_values: v.pipe(
              v.array(v.string()),
              v.description('Telephony region options provided by Zoom to select from.'),
            ),
            selection_values: v.pipe(
              v.array(v.string()),
              v.description(
                'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
              ),
            ),
          }),
        ),
        v.description(
          'Indicates where most of the participants call into or call from duriing a meeting.',
        ),
      ),
    ),
    third_party_audio: v.optional(
      v.pipe(v.boolean(), v.description('Third party audio conference.')),
    ),
  }),
  v.metadata({ ref: 'UserSettingsTelephony' }),
)

export type UserSettingsTelephony = v.InferOutput<typeof UserSettingsTelephonySchema>

export const UserSettingsUpdateSchema = v.pipe(
  v.partial(
    v.object({
      email_notification: v.pipe(
        v.object({
          alternative_host_reminder: v.pipe(
            v.optional(v.boolean(), false),
            v.description('When an alternative host is set or removed from a meeting.'),
          ),
          cancel_meeting_reminder: v.pipe(
            v.optional(v.boolean(), false),
            v.description('When a meeting is cancelled.'),
          ),
          jbh_reminder: v.pipe(
            v.optional(v.boolean(), false),
            v.description('When attendees join meeting before host.'),
          ),
          schedule_for_reminder: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
            ),
          ),
        }),
        v.description(''),
      ),
      feature: v.pipe(
        v.partial(
          v.object({
            large_meeting: v.pipe(
              v.boolean(),
              v.description(
                'Enable [large meeting](https://support.zoom.us/hc/en-us/articles/201362823-What-is-a-Large-Meeting-) feature for the user.',
              ),
            ),
            large_meeting_capacity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Set the meeting capacity for the user if the user has **Large meeting** feature enabled. The value for the field can be either 500 or 1000.',
              ),
            ),
            meeting_capacity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "Set a user's meeting capacity. User’s meeting capacity denotes the maximum number of participants that can join a meeting scheduled by the user.",
              ),
            ),
            webinar: v.pipe(v.boolean(), v.description('Enable Webinar feature for the user.')),
            webinar_capacity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Set the Webinar capacity for a user who has the Webinar feature enabled. The value of this field can be 100, 500, 1000, 3000, 5000 or 10000.',
              ),
            ),
            zoom_phone: v.pipe(v.boolean(), v.description('Zoom phone feature.')),
          }),
        ),
        v.description(''),
      ),
      in_meeting: v.pipe(
        v.object({
          allow_live_streaming: v.optional(
            v.pipe(v.boolean(), v.description('Allow live streaming.')),
          ),
          annotation: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Allow participants to use annotation tools.'),
          ),
          attendee_on_hold: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
            ),
          ),
          auto_saving_chat: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Auto save all in-meeting chats.'),
          ),
          breakout_room: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Allow host to split meeting participants into separate breakout rooms.'),
          ),
          chat: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Enable chat during meeting for all participants.'),
          ),
          closed_caption: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Enable closed captions.'),
          ),
          co_host: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Allow the host to add co-hosts.'),
          ),
          custom_data_center_regions: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
              ),
            ),
          ),
          custom_live_streaming_service: v.optional(
            v.pipe(v.boolean(), v.description('Allow custom live streaming.')),
          ),
          custom_service_instructions: v.optional(
            v.pipe(v.string(), v.description('Custom service instructions.')),
          ),
          data_center_regions: v.optional(
            v.pipe(
              v.union([
                v.literal('HK'),
                v.literal('AU'),
                v.literal('IN'),
                v.literal('TY'),
                v.literal('CN'),
                v.literal('US'),
                v.literal('CA'),
                v.literal('DE'),
                v.literal('NL'),
                v.literal('LA'),
              ]),
              v.description(
                'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
              ),
            ),
          ),
          e2e_encryption: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
              ),
            ),
          ),
          entry_exit_chime: v.pipe(
            v.optional(v.picklist(['host', 'all', 'none']), 'all'),
            v.description(
              'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
            ),
          ),
          far_end_camera_control: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Allow another user to take control of the camera.'),
          ),
          feedback: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Enable option to send feedback to Zoom at the end of the meeting.'),
          ),
          file_transfer: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
              ),
            ),
          ),
          group_hd: v.pipe(v.optional(v.boolean(), false), v.description('Enable group HD video.')),
          non_verbal_feedback: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Enable non-verbal feedback through screens.'),
          ),
          polling: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Add polls to the meeting controls.'),
          ),
          private_chat: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Enable 1:1 private chat between participants during meetings.'),
          ),
          record_play_voice: v.optional(
            v.pipe(v.boolean(), v.description('Record and play their own voice.')),
          ),
          remote_control: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Enable remote control during screensharing.'),
          ),
          remote_support: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Allow host to provide 1:1 remote support to a participant.'),
          ),
          request_permission_to_unmute: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
              ),
            ),
          ),
          screen_sharing: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Allow host and participants to share their screen or content during meetings\n',
              ),
            ),
          ),
          share_dual_camera: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Share dual camera (deprecated).'),
          ),
          show_meeting_control_toolbar: v.optional(
            v.pipe(v.boolean(), v.description('Always show meeting controls during a meeting.')),
          ),
          virtual_background: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Enable virtual background.'),
          ),
          virtual_background_settings: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  allow_upload_custom: v.pipe(
                    v.boolean(),
                    v.description('Allow user to upload custom backgrounds.'),
                  ),
                  allow_videos: v.pipe(
                    v.boolean(),
                    v.description('Allow use of videos for virtual backgrounds.'),
                  ),
                  enable: v.pipe(v.boolean(), v.description('Enable virtual background.')),
                  files: v.array(
                    v.partial(
                      v.object({
                        id: v.pipe(v.string(), v.description('Unique identifier of the file.')),
                        is_default: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether or not this file is the default virtual background file.',
                          ),
                        ),
                        name: v.pipe(v.string(), v.description('File name.')),
                        size: v.pipe(v.string(), v.description('File size.')),
                        type: v.pipe(v.string(), v.description('File type.')),
                      }),
                    ),
                  ),
                }),
              ),
              v.description('Settings to manage virtual background.'),
            ),
          ),
          waiting_room: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Enable Waiting room - if enabled, attendees can only join after host approves.',
            ),
          ),
          who_can_share_screen: v.optional(
            v.pipe(
              v.picklist(['host', 'all']),
              v.description(
                'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              ),
            ),
          ),
          who_can_share_screen_when_someone_is_sharing: v.optional(
            v.pipe(
              v.picklist(['host', 'all']),
              v.description(
                'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              ),
            ),
          ),
          workplace_by_facebook: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Allow livestreaming by host through Workplace by Facebook.'),
            ),
          ),
        }),
        v.description(''),
      ),
      profile: v.partial(
        v.object({
          recording_storage_location: v.partial(
            v.object({
              allowed_values: v.pipe(
                v.array(v.string()),
                v.description(
                  'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                ),
              ),
              value: v.pipe(v.string(), v.description('Abbreviated country code.')),
            }),
          ),
        }),
      ),
      recording: v.pipe(
        v.object({
          ask_host_to_confirm_disclaimer: v.optional(
            v.pipe(v.boolean(), v.description('Ask host to confirm the disclaimer.')),
          ),
          ask_participants_to_consent_disclaimer: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
              ),
            ),
          ),
          auto_delete_cmr: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Auto delete cloud recordings.'),
          ),
          auto_delete_cmr_days: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(60)),
              v.description('A specified number of days of auto delete cloud recordings.'),
            ),
          ),
          auto_recording: v.pipe(
            v.optional(v.picklist(['local', 'cloud', 'none']), 'local'),
            v.description(
              'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
            ),
          ),
          cloud_recording: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Cloud recording.'),
          ),
          host_pause_stop_recording: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Host can pause/stop the auto recording in the cloud.'),
          ),
          ip_address_access_control: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  enable: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                    ),
                  ),
                  ip_addresses_or_ranges: v.pipe(
                    v.string(),
                    v.description(
                      'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                    ),
                  ),
                }),
              ),
              v.description(
                'Setting to allow cloud recording access only from specific IP address ranges.\n',
              ),
            ),
          ),
          local_recording: v.optional(v.pipe(v.boolean(), v.description('Local recording.'))),
          record_audio_file: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Record an audio only file.'),
          ),
          record_gallery_view: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Record the gallery view.'),
          ),
          record_speaker_view: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Record the active speaker view.'),
          ),
          recording_audio_transcript: v.optional(
            v.pipe(v.boolean(), v.description('Audio transcript.')),
          ),
          recording_disclaimer: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Show a disclaimer to participants before a recording starts\n'),
            ),
          ),
          recording_password_requirement: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  have_letter: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                    ),
                  ),
                  have_number: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                    ),
                  ),
                  have_special_character: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                    ),
                  ),
                  length: v.pipe(
                    v.pipe(v.number(), v.integer(), v.maxValue(10)),
                    v.description('Minimum required length for the passcode.'),
                  ),
                  only_allow_numeric: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates whether or not passcode must contain only numeric characters.',
                    ),
                  ),
                }),
              ),
              v.description(
                'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
              ),
            ),
          ),
          save_chat_text: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Save chat text from the meeting.'),
          ),
          show_timestamp: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Show timestamp on video.'),
          ),
        }),
        v.description(''),
      ),
      schedule_meeting: v.pipe(
        v.object({
          audio_type: v.pipe(
            v.optional(v.picklist(['both', 'telephony', 'voip', 'thirdParty']), 'voip'),
            v.description(
              'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
            ),
          ),
          default_password_for_scheduled_meetings: v.optional(
            v.pipe(v.string(), v.description('Passcode for already scheduled meetings\n')),
          ),
          embed_password_in_join_link: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
              ),
            ),
          ),
          force_pmi_jbh_password: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Require a passcode for personal meetings if attendees can join before host.',
              ),
            ),
          ),
          host_video: v.optional(
            v.pipe(v.boolean(), v.description('Start meetings with host video on.')),
          ),
          join_before_host: v.optional(
            v.pipe(v.boolean(), v.description('Join the meeting before host arrives.')),
          ),
          meeting_password_requirement: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  consecutive_characters_length: v.union([
                    v.literal(0),
                    v.literal(4),
                    v.literal(5),
                    v.literal(6),
                    v.literal(7),
                    v.literal(8),
                  ]),
                  have_letter: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                    ),
                  ),
                  have_number: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                    ),
                  ),
                  have_special_character: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                    ),
                  ),
                  have_upper_and_lower_characters: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                    ),
                  ),
                  length: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The minimum length that the meeting/webinar passcode needs to have.',
                    ),
                  ),
                  only_allow_numeric: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, the passcode must only contain numbers and no other characters.',
                    ),
                  ),
                  weak_enhance_detection: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, users will be informed if the provided passcode is weak.',
                    ),
                  ),
                }),
              ),
              v.description(
                'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
              ),
            ),
          ),
          participants_video: v.optional(
            v.pipe(v.boolean(), v.description('Start meetings with participants video on.')),
          ),
          personal_meeting: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
              ),
            ),
          ),
          pmi_password: v.optional(v.pipe(v.string(), v.description('PMI passcode\n'))),
          pstn_password_protected: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Generate and require passcode for participants joining by phone.'),
            ),
          ),
          require_password_for_instant_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              ),
            ),
          ),
          require_password_for_pmi_meetings: v.optional(
            v.pipe(
              v.picklist(['jbh_only', 'all', 'none']),
              v.description(
                'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              ),
            ),
          ),
          require_password_for_scheduled_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Require a passcode for meetings which have already been scheduled\n'),
            ),
          ),
          require_password_for_scheduling_new_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              ),
            ),
          ),
          use_pmi_for_instant_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Use Personal Meeting ID (PMI) when starting an instant meeting\n'),
            ),
          ),
          use_pmi_for_scheduled_meetings: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Use Personal Meeting ID (PMI) when scheduling a meeting\n'),
            ),
          ),
        }),
        v.description(''),
      ),
      telephony: v.object({
        audio_conference_info: v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(2048)), ''),
          v.description('Third party audio conference info.'),
        ),
        show_international_numbers_link: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Show the international numbers link on the invitation email.'),
          ),
        ),
        telephony_regions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                selection_values: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                  ),
                ),
              }),
            ),
            v.description(
              'Indicates where most of the participants call into or call from duriing a meeting.',
            ),
          ),
        ),
        third_party_audio: v.optional(
          v.pipe(v.boolean(), v.description('Third party audio conference.')),
        ),
      }),
      tsp: v.pipe(
        v.partial(
          v.object({
            call_out: v.pipe(v.boolean(), v.description('Call Out')),
            call_out_countries: v.pipe(
              v.array(v.any()),
              v.description('Call Out Countries/Regions'),
            ),
            show_international_numbers_link: v.pipe(
              v.boolean(),
              v.description('Show international numbers link on the invitation email'),
            ),
          }),
        ),
        v.description('Account Settings: TSP.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UserSettingsUpdate' }),
)

export type UserSettingsUpdate = v.InferOutput<typeof UserSettingsUpdateSchema>

export const UserUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      cms_user_id: v.optional(v.pipe(v.string(), v.description('Kaltura user ID.'))),
      company: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description("User's company.")),
      ),
      custom_attributes: v.optional(
        v.pipe(
          v.partial(
            v.object({
              key: v.pipe(v.string(), v.description('Identifier for the custom attribute.')),
              name: v.pipe(v.string(), v.description('Name of the custom attribute.')),
              value: v.pipe(v.string(), v.description('Value of the custom attribute.')),
            }),
          ),
          v.description('Custom attribute(s) of the user.'),
        ),
      ),
      dept: v.optional(
        v.pipe(v.string(), v.description('Department for user profile: use for report.')),
      ),
      first_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description("User's first name. Cannot contain more than 5 Chinese characters."),
        ),
      ),
      group_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Provide unique identifier of the group that you would like to add a [pending user](https://support.zoom.us/hc/en-us/articles/201363183-Managing-users#h_13c87a2a-ecd6-40ad-be61-a9935e660edb) to. The value of this field can be retrieved from [List Groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.',
          ),
        ),
      ),
      host_key: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(10)),
          v.description('Host key. It should be a 6-10 digit number.'),
        ),
      ),
      job_title: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description("User's job title.")),
      ),
      language: v.optional(v.pipe(v.string(), v.description('language'))),
      last_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description("User's last name. Cannot contain more than 5 Chinese characters."),
        ),
      ),
      location: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description("User's location.")),
      ),
      manager: v.optional(
        v.pipe(v.pipe(v.string(), v.email()), v.description('The manager for the user.')),
      ),
      phone_country: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **country** field of the **phone_numbers** object instead to select the country for the phone number.\n\n\n\n[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `phone_number` field is a Brazil based number, the value of the `phone_country` field should be `BR`.',
          ),
        ),
      ),
      phone_number: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead to assign phone number(s) to a user.\n\n\nPhone number of the user. To update a phone number, you must also provide the `phone_country` field.',
          ),
        ),
      ),
      phone_numbers: v.optional(
        v.partial(
          v.object({
            code: v.pipe(
              v.string(),
              v.description(
                'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
              ),
            ),
            country: v.pipe(
              v.string(),
              v.description(
                '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
              ),
            ),
            number: v.pipe(v.string(), v.description('Phone number of the user.')),
          }),
        ),
      ),
      pmi: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Personal meeting ID: length must be 10.'),
        ),
      ),
      timezone: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The time zone ID for a user profile. For this parameter value please refer to the ID value in the [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list.',
          ),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(99)]),
          v.description(
            'User types:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
          ),
        ),
      ),
      use_pmi: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Use Personal Meeting ID for instant meetings.'),
      ),
      vanity_name: v.optional(v.pipe(v.string(), v.description('Personal meeting room name.'))),
    }),
    v.description('The user update object represents a user on Zoom.'),
  ),
  v.metadata({ ref: 'UserUpdate' }),
)

export type UserUpdate = v.InferOutput<typeof UserUpdateSchema>

export const WebinarSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.object({
        agenda: v.optional(v.pipe(v.string(), v.description('Webinar description.'))),
        duration: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Webinar duration (minutes). Used for scheduled webinars only.'),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Webinar Passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
            ),
          ),
        ),
        recurrence: v.optional(
          v.pipe(
            v.object({
              end_date_time: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                  ),
                ),
              ),
              end_times: v.pipe(
                v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
                v.description(
                  'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
                ),
              ),
              monthly_day: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                  ),
                ),
              ),
              monthly_week: v.optional(
                v.pipe(
                  v.union([v.literal(-1), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
                  v.description(
                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                  ),
                ),
              ),
              monthly_week_day: v.optional(
                v.pipe(
                  v.union([
                    v.literal(1),
                    v.literal(2),
                    v.literal(3),
                    v.literal(4),
                    v.literal(5),
                    v.literal(6),
                    v.literal(7),
                  ]),
                  v.description(
                    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                  ),
                ),
              ),
              repeat_interval: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                  ),
                ),
              ),
              type: v.pipe(
                v.union([v.literal(1), v.literal(2), v.literal(3)]),
                v.description(
                  'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                ),
              ),
              weekly_days: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                  ),
                ),
              ),
            }),
            v.description(
              'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
            ),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.object({
              allow_multiple_devices: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Allow attendees to join from multiple devices.'),
                ),
              ),
              alternative_hosts: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Alternative host emails or IDs. Multiple values separated by comma.',
                  ),
                ),
              ),
              approval_type: v.pipe(
                v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
                v.description(
                  '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                ),
              ),
              attendees_and_panelists_reminder_email_notification: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      enable: v.pipe(
                        v.boolean(),
                        v.description(
                          '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                        ),
                      ),
                      type: v.pipe(
                        v.union([
                          v.literal(0),
                          v.literal(1),
                          v.literal(2),
                          v.literal(3),
                          v.literal(4),
                          v.literal(5),
                          v.literal(6),
                          v.literal(7),
                        ]),
                        v.description(
                          '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Send reminder email to attendees and panelists.'),
                ),
              ),
              audio: v.pipe(
                v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
                v.description(
                  'Determine how participants can join the audio portion of the webinar.',
                ),
              ),
              authentication_domains: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                  ),
                ),
              ),
              authentication_name: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                  ),
                ),
              ),
              authentication_option: v.optional(
                v.pipe(v.string(), v.description('Webinar authentication option id.')),
              ),
              auto_recording: v.pipe(
                v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
                v.description(
                  'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                ),
              ),
              close_registration: v.optional(
                v.pipe(v.boolean(), v.description('Close registration after event date.')),
              ),
              contact_email: v.optional(
                v.pipe(v.string(), v.description('Contact email for registration')),
              ),
              contact_name: v.optional(
                v.pipe(v.string(), v.description('Contact name for registration')),
              ),
              email_language: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                  ),
                ),
              ),
              enforce_login: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                  ),
                ),
              ),
              enforce_login_domains: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                  ),
                ),
              ),
              follow_up_absentees_email_notification: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      enable: v.pipe(
                        v.boolean(),
                        v.description(
                          '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                        ),
                      ),
                      type: v.pipe(
                        v.union([
                          v.literal(0),
                          v.literal(1),
                          v.literal(2),
                          v.literal(3),
                          v.literal(4),
                          v.literal(5),
                          v.literal(6),
                          v.literal(7),
                        ]),
                        v.description(
                          '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Send follow-up email to absentees.'),
                ),
              ),
              follow_up_attendees_email_notification: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      enable: v.pipe(
                        v.boolean(),
                        v.description(
                          '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                        ),
                      ),
                      type: v.pipe(
                        v.union([
                          v.literal(0),
                          v.literal(1),
                          v.literal(2),
                          v.literal(3),
                          v.literal(4),
                          v.literal(5),
                          v.literal(6),
                          v.literal(7),
                        ]),
                        v.description(
                          '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Send follow-up email to attendees.'),
                ),
              ),
              global_dial_in_countries: v.optional(
                v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
              ),
              hd_video: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Default to HD video.'),
              ),
              host_video: v.optional(
                v.pipe(v.boolean(), v.description('Start video when host joins webinar.')),
              ),
              meeting_authentication: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('`true`- Only authenticated users can join Webinar.'),
                ),
              ),
              notify_registrants: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Send notification email to registrants when the host updates a webinar.',
                  ),
                ),
              ),
              on_demand: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Make the webinar on-demand'),
              ),
              panelists_invitation_email_notification: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                  ),
                ),
              ),
              panelists_video: v.optional(
                v.pipe(v.boolean(), v.description('Start video when panelists join webinar.')),
              ),
              post_webinar_survey: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                  ),
                ),
              ),
              practice_session: v.pipe(
                v.optional(v.boolean(), false),
                v.description('Enable practice session.'),
              ),
              question_and_answer: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      allow_anonymous_questions: v.pipe(
                        v.boolean(),
                        v.description(
                          '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                        ),
                      ),
                      answer_questions: v.pipe(
                        v.picklist(['only', 'all']),
                        v.description(
                          'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                        ),
                      ),
                      attendees_can_comment: v.pipe(
                        v.boolean(),
                        v.description(
                          '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                        ),
                      ),
                      attendees_can_upvote: v.pipe(
                        v.boolean(),
                        v.description(
                          '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                        ),
                      ),
                      enable: v.pipe(
                        v.boolean(),
                        v.description(
                          "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                  ),
                ),
              ),
              registrants_confirmation_email: v.optional(
                v.pipe(v.boolean(), v.description('Send confirmation email to registrants')),
              ),
              registrants_email_notification: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                  ),
                ),
              ),
              registrants_restrict_number: v.pipe(
                v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20000)), 0),
                v.description(
                  'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                ),
              ),
              registration_type: v.pipe(
                v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
                v.description(
                  'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                ),
              ),
              show_share_button: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Show social share buttons on the registration page.'),
                ),
              ),
              survey_url: v.optional(
                v.pipe(v.string(), v.description('Survey url for post webinar survey')),
              ),
            }),
            v.description('Webinar settings.'),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
            ),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
            ),
          ),
        ),
        topic: v.optional(v.pipe(v.string(), v.description('Webinar topic.'))),
        tracking_fields: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  field: v.pipe(v.string(), v.description('Tracking fields type')),
                  value: v.pipe(v.string(), v.description('Tracking fields value')),
                }),
              ),
            ),
            v.description('Tracking fields'),
          ),
        ),
        type: v.pipe(
          v.optional(v.union([v.literal(5), v.literal(6), v.literal(9)]), 5),
          v.description(
            'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
          ),
        ),
      }),
      v.description('Base webinar object for sessions.'),
    ),
    v.description('Webinar object.'),
  ),
  v.metadata({ ref: 'Webinar' }),
)

export type Webinar = v.InferOutput<typeof WebinarSchema>

export const WebinarInfoSchema = v.pipe(
  v.pipe(
    v.object({
      agenda: v.optional(v.pipe(v.string(), v.description('Webinar agenda.'))),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Create time.'),
        ),
      ),
      duration: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Webinar duration.')),
      ),
      join_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL to join the Webinar. This URL should only be shared with the users who should be invited to the Webinar.',
          ),
        ),
      ),
      occurrences: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('Duration.')),
                  occurrence_id: v.pipe(
                    v.string(),
                    v.description(
                      'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
                    ),
                  ),
                  start_time: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Start time.'),
                  ),
                  status: v.pipe(v.string(), v.description('Occurrence status.')),
                }),
              ),
              v.description(
                'Occurence object. This object is only returned for Recurring Webinars.',
              ),
            ),
          ),
          v.description('Array of occurrence objects.'),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(10)),
          v.description(
            'Webinar passcode. \n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n\n\n',
          ),
        ),
      ),
      recurrence: v.optional(
        v.pipe(
          v.object({
            end_date_time: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                ),
              ),
            ),
            end_times: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
              v.description(
                'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
              ),
            ),
            monthly_day: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                ),
              ),
            ),
            monthly_week: v.optional(
              v.pipe(
                v.union([v.literal(-1), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
                v.description(
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                ),
              ),
            ),
            monthly_week_day: v.optional(
              v.pipe(
                v.union([
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                ]),
                v.description(
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                ),
              ),
            ),
            repeat_interval: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                ),
              ),
            ),
            type: v.pipe(
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
              v.description(
                'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
              ),
            ),
            weekly_days: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                ),
              ),
            ),
          }),
          v.description(
            'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
          ),
        ),
      ),
      settings: v.optional(
        v.pipe(
          v.object({
            allow_multiple_devices: v.optional(
              v.pipe(v.boolean(), v.description('Allow attendees to join from multiple devices.')),
            ),
            alternative_hosts: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Alternative host emails or IDs. Multiple values separated by comma.',
                ),
              ),
            ),
            approval_type: v.pipe(
              v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
              v.description(
                '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              ),
            ),
            attendees_and_panelists_reminder_email_notification: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                      ),
                    ),
                    type: v.pipe(
                      v.union([
                        v.literal(0),
                        v.literal(1),
                        v.literal(2),
                        v.literal(3),
                        v.literal(4),
                        v.literal(5),
                        v.literal(6),
                        v.literal(7),
                      ]),
                      v.description(
                        '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                      ),
                    ),
                  }),
                ),
                v.description('Send reminder email to attendees and panelists.'),
              ),
            ),
            audio: v.pipe(
              v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
              v.description(
                'Determine how participants can join the audio portion of the webinar.',
              ),
            ),
            authentication_domains: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                ),
              ),
            ),
            authentication_name: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                ),
              ),
            ),
            authentication_option: v.optional(
              v.pipe(v.string(), v.description('Webinar authentication option id.')),
            ),
            auto_recording: v.pipe(
              v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
              v.description(
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              ),
            ),
            close_registration: v.optional(
              v.pipe(v.boolean(), v.description('Close registration after event date.')),
            ),
            contact_email: v.optional(
              v.pipe(v.string(), v.description('Contact email for registration')),
            ),
            contact_name: v.optional(
              v.pipe(v.string(), v.description('Contact name for registration')),
            ),
            email_language: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                ),
              ),
            ),
            enforce_login: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                ),
              ),
            ),
            enforce_login_domains: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                ),
              ),
            ),
            follow_up_absentees_email_notification: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                      ),
                    ),
                    type: v.pipe(
                      v.union([
                        v.literal(0),
                        v.literal(1),
                        v.literal(2),
                        v.literal(3),
                        v.literal(4),
                        v.literal(5),
                        v.literal(6),
                        v.literal(7),
                      ]),
                      v.description(
                        '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                      ),
                    ),
                  }),
                ),
                v.description('Send follow-up email to absentees.'),
              ),
            ),
            follow_up_attendees_email_notification: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                      ),
                    ),
                    type: v.pipe(
                      v.union([
                        v.literal(0),
                        v.literal(1),
                        v.literal(2),
                        v.literal(3),
                        v.literal(4),
                        v.literal(5),
                        v.literal(6),
                        v.literal(7),
                      ]),
                      v.description(
                        '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                      ),
                    ),
                  }),
                ),
                v.description('Send follow-up email to attendees.'),
              ),
            ),
            global_dial_in_countries: v.optional(
              v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
            ),
            hd_video: v.pipe(v.optional(v.boolean(), false), v.description('Default to HD video.')),
            host_video: v.optional(
              v.pipe(v.boolean(), v.description('Start video when host joins webinar.')),
            ),
            meeting_authentication: v.optional(
              v.pipe(
                v.boolean(),
                v.description('`true`- Only authenticated users can join Webinar.'),
              ),
            ),
            notify_registrants: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Send notification email to registrants when the host updates a webinar.',
                ),
              ),
            ),
            on_demand: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Make the webinar on-demand'),
            ),
            panelists_invitation_email_notification: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                ),
              ),
            ),
            panelists_video: v.optional(
              v.pipe(v.boolean(), v.description('Start video when panelists join webinar.')),
            ),
            post_webinar_survey: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                ),
              ),
            ),
            practice_session: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Enable practice session.'),
            ),
            question_and_answer: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    allow_anonymous_questions: v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                      ),
                    ),
                    answer_questions: v.pipe(
                      v.picklist(['only', 'all']),
                      v.description(
                        'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                      ),
                    ),
                    attendees_can_comment: v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                      ),
                    ),
                    attendees_can_upvote: v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                      ),
                    ),
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                      ),
                    ),
                  }),
                ),
                v.description(
                  "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                ),
              ),
            ),
            registrants_confirmation_email: v.optional(
              v.pipe(v.boolean(), v.description('Send confirmation email to registrants')),
            ),
            registrants_email_notification: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                ),
              ),
            ),
            registrants_restrict_number: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20000)), 0),
              v.description(
                'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
              ),
            ),
            registration_type: v.pipe(
              v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
              v.description(
                'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
              ),
            ),
            show_share_button: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Show social share buttons on the registration page.'),
              ),
            ),
            survey_url: v.optional(
              v.pipe(v.string(), v.description('Survey url for post webinar survey')),
            ),
          }),
          v.description('Webinar settings.'),
        ),
      ),
      start_time: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Webinar start time in GMT/UTC.'),
        ),
      ),
      start_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '<br><aside>The <code>start_url</code> of a Webinar is a URL using which a host or an alternative host can start the Webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the Webinar. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the latest value for the <code>start_url</code> field programmatically (after expiry), you must call the [Retrieve a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar) and refer to the value of the <code>start_url</code> field in the response.</aside><br><br><br>',
          ),
        ),
      ),
      timezone: v.optional(v.pipe(v.string(), v.description('Time zone to format start_time.'))),
      topic: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(200)), v.description('Webinar topic.')),
      ),
      tracking_fields: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                field: v.pipe(v.string(), v.description('Tracking fields type')),
                value: v.pipe(v.string(), v.description('Tracking fields value')),
              }),
            ),
          ),
          v.description('Tracking fields'),
        ),
      ),
      type: v.pipe(
        v.optional(v.union([v.literal(5), v.literal(6), v.literal(9)]), 5),
        v.description(
          'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
        ),
      ),
    }),
    v.description('Webinar object.'),
  ),
  v.metadata({ ref: 'WebinarInfo' }),
)

export type WebinarInfo = v.InferOutput<typeof WebinarInfoSchema>

export const WebinarInstancesSchema = v.pipe(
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
  v.metadata({ ref: 'WebinarInstances' }),
)

export type WebinarInstances = v.InferOutput<typeof WebinarInstancesSchema>

export const WebinarListSchema = v.pipe(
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
              v.description('The total number of all the records available across pages.'),
            ),
          ),
        }),
        v.description('Pagination Object.'),
      ),
      v.partial(
        v.object({
          webinars: v.pipe(
            v.array(
              v.partial(
                v.object({
                  agenda: v.pipe(
                    v.string(),
                    v.description(
                      'Webinar Description. The length of agenda gets truncated to 250 characters when you list all webinars for a user. To view the complete agenda, retrieve details for a single webinar [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar).',
                    ),
                  ),
                  created_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Time of webinar creation.'),
                  ),
                  duration: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Meeting duration.'),
                  ),
                  host_id: v.pipe(v.string(), v.description('ID of the host of the webinar.')),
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
                  join_url: v.pipe(
                    v.string(),
                    v.description(
                      'Join URL of the webinar (using which others can join the webinar).',
                    ),
                  ),
                  start_time: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Scheduled start time of the Webinar.'),
                  ),
                  timezone: v.pipe(
                    v.string(),
                    v.description(
                      '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) for the Webinar.',
                    ),
                  ),
                  topic: v.pipe(v.string(), v.description('Meeting topic.')),
                  type: v.pipe(
                    v.string(),
                    v.description(
                      'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
                    ),
                  ),
                  uuid: v.pipe(
                    v.string(),
                    v.description(
                      'Unique identifier of a Webinar. Each webinar instance will generate its own UUID. Once a Webinar ends, the value of uuid for the same webinar will be different from when it was scheduled.',
                    ),
                  ),
                }),
              ),
            ),
            v.description('List of webinar objects.'),
          ),
        }),
      ),
    ]),
    v.description('List of webinars.'),
  ),
  v.metadata({ ref: 'WebinarList' }),
)

export type WebinarList = v.InferOutput<typeof WebinarListSchema>

export const WebinarMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        custom_keys: v.pipe(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  key: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(64)),
                    v.description('Custom key associated with the Webinar.'),
                  ),
                  value: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description('Value of the custom key associated with the Webinar.'),
                  ),
                }),
              ),
            ),
            v.maxLength(10),
          ),
          v.description('Custom keys and values assigned to the Webinar.'),
        ),
        dept: v.pipe(v.string(), v.description('Department of the host.')),
        duration: v.pipe(
          v.string(),
          v.description(
            'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
          ),
        ),
        email: v.pipe(v.string(), v.description('User email.')),
        end_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Webinar end time.'),
        ),
        has_3rd_party_audio: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not TSP was used for the Webinar.'),
        ),
        has_pstn: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not PSTN was used for the Webinar.'),
        ),
        has_recording: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not recording was used for the Webinar.'),
        ),
        has_screen_share: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not screen sharing was used for the Webinar.'),
        ),
        has_sip: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not SIP was used for the Webinar.'),
        ),
        has_video: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not video was used for the Webinar.'),
        ),
        has_voip: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not VoIP was used for the Webinar.'),
        ),
        host: v.pipe(v.string(), v.description('User display name.')),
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
        participants: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Webinar participant count.'),
        ),
        start_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Webinar start time.'),
        ),
        topic: v.pipe(v.string(), v.description('Webinar topic.')),
        user_type: v.pipe(v.string(), v.description('User type.')),
        uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Webinar UUID.'),
        ),
      }),
    ),
    v.description('Webinar metric details.'),
  ),
  v.metadata({ ref: 'WebinarMetric' }),
)

export type WebinarMetric = v.InferOutput<typeof WebinarMetricSchema>

export const WebinarPanelistSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        panelists: v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  email: v.pipe(v.pipe(v.string(), v.email()), v.description("Panelist's email.")),
                  name: v.pipe(v.string(), v.description("Panelist's full name.")),
                }),
              ),
              v.description('Panelist base object.'),
            ),
          ),
          v.description('List of panelist objects.'),
        ),
      }),
    ),
    v.description('Webinar panelist.'),
  ),
  v.metadata({ ref: 'WebinarPanelist' }),
)

export type WebinarPanelist = v.InferOutput<typeof WebinarPanelistSchema>

export const WebinarPanelistListSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.partial(
        v.object({
          panelists: v.pipe(
            v.array(
              v.intersect([
                v.partial(v.object({ id: v.pipe(v.string(), v.description("Panelist's ID.")) })),
                v.pipe(
                  v.partial(
                    v.object({
                      email: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description("Panelist's email."),
                      ),
                      name: v.pipe(v.string(), v.description("Panelist's full name.")),
                    }),
                  ),
                  v.description('Panelist base object.'),
                ),
                v.partial(v.object({ join_url: v.pipe(v.string(), v.description('Join URL.')) })),
              ]),
            ),
            v.description('List of panelist objects.'),
          ),
          total_records: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total records.')),
        }),
      ),
      v.description('List of panelists.'),
    ),
    v.description('Webinar panelist.'),
  ),
  v.metadata({ ref: 'WebinarPanelistList' }),
)

export type WebinarPanelistList = v.InferOutput<typeof WebinarPanelistListSchema>

export const WebinarRegistrantSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.object({
        address: v.optional(v.pipe(v.string(), v.description("Registrant's address."))),
        city: v.optional(v.pipe(v.string(), v.description("Registrant's city."))),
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
                v.partial(v.object({ title: v.string(), value: v.string() })),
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
        industry: v.optional(v.pipe(v.string(), v.description("Registrant's Industry."))),
        job_title: v.optional(v.pipe(v.string(), v.description("Registrant's job title."))),
        last_name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description("Registrant's last name.")),
        ),
        no_of_employees: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
            ),
          ),
        ),
        org: v.optional(v.pipe(v.string(), v.description("Registrant's Organization."))),
        phone: v.optional(v.pipe(v.string(), v.description("Registrant's Phone number."))),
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
        state: v.optional(v.pipe(v.string(), v.description("Registrant's State/Province."))),
        zip: v.optional(v.pipe(v.string(), v.description("Registrant's Zip/Postal Code."))),
      }),
      v.description('Registrant base object.'),
    ),
    v.description('Webinar registrant.'),
  ),
  v.metadata({ ref: 'WebinarRegistrant' }),
)

export type WebinarRegistrant = v.InferOutput<typeof WebinarRegistrantSchema>

export const WebinarRegistrantListSchema = v.pipe(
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
                v.description('The total number of all the records available across pages.'),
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
                  v.partial(v.object({ id: v.pipe(v.string(), v.description('Registrant ID.')) })),
                  v.pipe(
                    v.pipe(
                      v.object({
                        address: v.optional(
                          v.pipe(v.string(), v.description("Registrant's address.")),
                        ),
                        city: v.optional(v.pipe(v.string(), v.description("Registrant's city."))),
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
                                v.partial(v.object({ title: v.string(), value: v.string() })),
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
                          v.pipe(v.string(), v.description("Registrant's job title.")),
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
                          v.pipe(v.string(), v.description("Registrant's Organization.")),
                        ),
                        phone: v.optional(
                          v.pipe(v.string(), v.description("Registrant's Phone number.")),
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
                          v.pipe(v.string(), v.description("Registrant's State/Province.")),
                        ),
                        zip: v.optional(
                          v.pipe(v.string(), v.description("Registrant's Zip/Postal Code.")),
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
  v.metadata({ ref: 'WebinarRegistrantList' }),
)

export type WebinarRegistrantList = v.InferOutput<typeof WebinarRegistrantListSchema>

export const WebinarRegistrantQuestionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        custom_questions: v.pipe(
          v.array(
            v.partial(
              v.object({
                answers: v.pipe(
                  v.array(v.string()),
                  v.description("An array of answer choices. Can't be used for short answer type."),
                ),
                required: v.pipe(
                  v.boolean(),
                  v.description(
                    'State whether or not the custom question is required to be answered by a registrant.',
                  ),
                ),
                title: v.pipe(v.string(), v.description('Custom question.')),
                type: v.pipe(
                  v.picklist(['short', 'single_radio', 'single_dropdown', 'multiple']),
                  v.description('The question-answer type.'),
                ),
              }),
            ),
          ),
          v.description('Array of Registrant Custom Questions.'),
        ),
        questions: v.pipe(
          v.array(
            v.partial(
              v.object({
                field_name: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description('Field name'),
                ),
                required: v.pipe(
                  v.boolean(),
                  v.description('State whether the selected fields are required or optional.'),
                ),
              }),
            ),
          ),
          v.description(
            'Array of registration fields whose values should be provided by registrants during registration.',
          ),
        ),
      }),
    ),
    v.description('Webinar Registrant Questions'),
  ),
  v.metadata({ ref: 'WebinarRegistrantQuestions' }),
)

export type WebinarRegistrantQuestions = v.InferOutput<typeof WebinarRegistrantQuestionsSchema>

export const WebinarSettingsSchema = v.pipe(
  v.pipe(
    v.object({
      allow_multiple_devices: v.optional(
        v.pipe(v.boolean(), v.description('Allow attendees to join from multiple devices.')),
      ),
      alternative_hosts: v.optional(
        v.pipe(
          v.string(),
          v.description('Alternative host emails or IDs. Multiple values separated by comma.'),
        ),
      ),
      approval_type: v.pipe(
        v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
        v.description(
          '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
        ),
      ),
      attendees_and_panelists_reminder_email_notification: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enable: v.pipe(
                v.boolean(),
                v.description(
                  '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                ),
              ),
              type: v.pipe(
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                ]),
                v.description(
                  '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                ),
              ),
            }),
          ),
          v.description('Send reminder email to attendees and panelists.'),
        ),
      ),
      audio: v.pipe(
        v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
        v.description('Determine how participants can join the audio portion of the webinar.'),
      ),
      authentication_domains: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
          ),
        ),
      ),
      authentication_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
          ),
        ),
      ),
      authentication_option: v.optional(
        v.pipe(v.string(), v.description('Webinar authentication option id.')),
      ),
      auto_recording: v.pipe(
        v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
        v.description(
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
        ),
      ),
      close_registration: v.optional(
        v.pipe(v.boolean(), v.description('Close registration after event date.')),
      ),
      contact_email: v.optional(
        v.pipe(v.string(), v.description('Contact email for registration')),
      ),
      contact_name: v.optional(v.pipe(v.string(), v.description('Contact name for registration'))),
      email_language: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
          ),
        ),
      ),
      enforce_login: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
          ),
        ),
      ),
      enforce_login_domains: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
          ),
        ),
      ),
      follow_up_absentees_email_notification: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enable: v.pipe(
                v.boolean(),
                v.description(
                  '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                ),
              ),
              type: v.pipe(
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                ]),
                v.description(
                  '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                ),
              ),
            }),
          ),
          v.description('Send follow-up email to absentees.'),
        ),
      ),
      follow_up_attendees_email_notification: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enable: v.pipe(
                v.boolean(),
                v.description(
                  '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                ),
              ),
              type: v.pipe(
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                ]),
                v.description(
                  '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                ),
              ),
            }),
          ),
          v.description('Send follow-up email to attendees.'),
        ),
      ),
      global_dial_in_countries: v.optional(
        v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
      ),
      hd_video: v.pipe(v.optional(v.boolean(), false), v.description('Default to HD video.')),
      host_video: v.optional(
        v.pipe(v.boolean(), v.description('Start video when host joins webinar.')),
      ),
      meeting_authentication: v.optional(
        v.pipe(v.boolean(), v.description('`true`- Only authenticated users can join Webinar.')),
      ),
      notify_registrants: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Send notification email to registrants when the host updates a webinar.'),
        ),
      ),
      on_demand: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Make the webinar on-demand'),
      ),
      panelists_invitation_email_notification: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
          ),
        ),
      ),
      panelists_video: v.optional(
        v.pipe(v.boolean(), v.description('Start video when panelists join webinar.')),
      ),
      post_webinar_survey: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Zoom will open a survey page in attendees' browsers after leaving the webinar",
          ),
        ),
      ),
      practice_session: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Enable practice session.'),
      ),
      question_and_answer: v.optional(
        v.pipe(
          v.partial(
            v.object({
              allow_anonymous_questions: v.pipe(
                v.boolean(),
                v.description(
                  '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                ),
              ),
              answer_questions: v.pipe(
                v.picklist(['only', 'all']),
                v.description(
                  'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                ),
              ),
              attendees_can_comment: v.pipe(
                v.boolean(),
                v.description(
                  '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                ),
              ),
              attendees_can_upvote: v.pipe(
                v.boolean(),
                v.description(
                  '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                ),
              ),
              enable: v.pipe(
                v.boolean(),
                v.description(
                  "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                ),
              ),
            }),
          ),
          v.description(
            "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
          ),
        ),
      ),
      registrants_confirmation_email: v.optional(
        v.pipe(v.boolean(), v.description('Send confirmation email to registrants')),
      ),
      registrants_email_notification: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
          ),
        ),
      ),
      registrants_restrict_number: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20000)), 0),
        v.description(
          'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
        ),
      ),
      registration_type: v.pipe(
        v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
        v.description(
          'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
        ),
      ),
      show_share_button: v.optional(
        v.pipe(v.boolean(), v.description('Show social share buttons on the registration page.')),
      ),
      survey_url: v.optional(
        v.pipe(v.string(), v.description('Survey url for post webinar survey')),
      ),
    }),
    v.description('Webinar settings.'),
  ),
  v.metadata({ ref: 'WebinarSettings' }),
)

export type WebinarSettings = v.InferOutput<typeof WebinarSettingsSchema>

export const WebinarUpdateSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.object({
        agenda: v.optional(v.pipe(v.string(), v.description('Webinar description.'))),
        duration: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Webinar duration (minutes). Used for scheduled webinar only.'),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(10)),
            v.description(
              '[Webinar passcode](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords). By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\nIf "**Require a passcode when scheduling new meetings**" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n\n\n\n\n\n\n',
            ),
          ),
        ),
        recurrence: v.optional(
          v.pipe(
            v.object({
              end_date_time: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                  ),
                ),
              ),
              end_times: v.pipe(
                v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
                v.description(
                  'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
                ),
              ),
              monthly_day: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 1),
                v.description(
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                ),
              ),
              monthly_week: v.optional(
                v.pipe(
                  v.union([v.literal(-1), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
                  v.description(
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                  ),
                ),
              ),
              monthly_week_day: v.optional(
                v.pipe(
                  v.union([
                    v.literal(1),
                    v.literal(2),
                    v.literal(3),
                    v.literal(4),
                    v.literal(5),
                    v.literal(6),
                    v.literal(7),
                  ]),
                  v.description(
                    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                  ),
                ),
              ),
              repeat_interval: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
                  ),
                ),
              ),
              type: v.pipe(
                v.union([v.literal(1), v.literal(2), v.literal(3)]),
                v.description(
                  'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
                ),
              ),
              weekly_days: v.pipe(
                v.optional(v.picklist(['1', '2', '3', '4', '5', '6', '7']), '1'),
                v.description(
                  'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                ),
              ),
            }),
            v.description(
              'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
            ),
          ),
        ),
        settings: v.optional(
          v.intersect([
            v.pipe(
              v.object({
                allow_multiple_devices: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Allow attendees to join from multiple devices.'),
                  ),
                ),
                alternative_hosts: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Alternative host emails or IDs. Multiple values separated by comma.',
                    ),
                  ),
                ),
                approval_type: v.pipe(
                  v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
                  v.description(
                    '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                  ),
                ),
                attendees_and_panelists_reminder_email_notification: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description(
                            '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                          ),
                        ),
                        type: v.pipe(
                          v.union([
                            v.literal(0),
                            v.literal(1),
                            v.literal(2),
                            v.literal(3),
                            v.literal(4),
                            v.literal(5),
                            v.literal(6),
                            v.literal(7),
                          ]),
                          v.description(
                            '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                          ),
                        ),
                      }),
                    ),
                    v.description('Send reminder email to attendees and panelists.'),
                  ),
                ),
                audio: v.pipe(
                  v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
                  v.description(
                    'Determine how participants can join the audio portion of the webinar.',
                  ),
                ),
                authentication_domains: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
                    ),
                  ),
                ),
                authentication_name: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
                    ),
                  ),
                ),
                authentication_option: v.optional(
                  v.pipe(v.string(), v.description('Webinar authentication option id.')),
                ),
                auto_recording: v.pipe(
                  v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
                  v.description(
                    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                  ),
                ),
                close_registration: v.optional(
                  v.pipe(v.boolean(), v.description('Close registration after event date.')),
                ),
                contact_email: v.optional(
                  v.pipe(v.string(), v.description('Contact email for registration')),
                ),
                contact_name: v.optional(
                  v.pipe(v.string(), v.description('Contact name for registration')),
                ),
                email_language: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                    ),
                  ),
                ),
                enforce_login: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                    ),
                  ),
                ),
                enforce_login_domains: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
                    ),
                  ),
                ),
                follow_up_absentees_email_notification: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description(
                            '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                          ),
                        ),
                        type: v.pipe(
                          v.union([
                            v.literal(0),
                            v.literal(1),
                            v.literal(2),
                            v.literal(3),
                            v.literal(4),
                            v.literal(5),
                            v.literal(6),
                            v.literal(7),
                          ]),
                          v.description(
                            '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                          ),
                        ),
                      }),
                    ),
                    v.description('Send follow-up email to absentees.'),
                  ),
                ),
                follow_up_attendees_email_notification: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description(
                            '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                          ),
                        ),
                        type: v.pipe(
                          v.union([
                            v.literal(0),
                            v.literal(1),
                            v.literal(2),
                            v.literal(3),
                            v.literal(4),
                            v.literal(5),
                            v.literal(6),
                            v.literal(7),
                          ]),
                          v.description(
                            '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                          ),
                        ),
                      }),
                    ),
                    v.description('Send follow-up email to attendees.'),
                  ),
                ),
                global_dial_in_countries: v.optional(
                  v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
                ),
                hd_video: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Default to HD video.'),
                ),
                host_video: v.optional(
                  v.pipe(v.boolean(), v.description('Start video when host joins webinar.')),
                ),
                meeting_authentication: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('`true`- Only authenticated users can join Webinar.'),
                  ),
                ),
                notify_registrants: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Send notification email to registrants when the host updates a webinar.',
                    ),
                  ),
                ),
                on_demand: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Make the webinar on-demand'),
                ),
                panelists_invitation_email_notification: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                    ),
                  ),
                ),
                panelists_video: v.optional(
                  v.pipe(v.boolean(), v.description('Start video when panelists join webinar.')),
                ),
                post_webinar_survey: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                    ),
                  ),
                ),
                practice_session: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Enable practice session.'),
                ),
                question_and_answer: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        allow_anonymous_questions: v.pipe(
                          v.boolean(),
                          v.description(
                            '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                          ),
                        ),
                        answer_questions: v.pipe(
                          v.picklist(['only', 'all']),
                          v.description(
                            'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                          ),
                        ),
                        attendees_can_comment: v.pipe(
                          v.boolean(),
                          v.description(
                            '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                          ),
                        ),
                        attendees_can_upvote: v.pipe(
                          v.boolean(),
                          v.description(
                            '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                          ),
                        ),
                        enable: v.pipe(
                          v.boolean(),
                          v.description(
                            "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                    ),
                  ),
                ),
                registrants_confirmation_email: v.optional(
                  v.pipe(v.boolean(), v.description('Send confirmation email to registrants')),
                ),
                registrants_email_notification: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                    ),
                  ),
                ),
                registrants_restrict_number: v.pipe(
                  v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20000)), 0),
                  v.description(
                    'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                  ),
                ),
                registration_type: v.pipe(
                  v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
                  v.description(
                    'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                  ),
                ),
                show_share_button: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Show social share buttons on the registration page.'),
                  ),
                ),
                survey_url: v.optional(
                  v.pipe(v.string(), v.description('Survey url for post webinar survey')),
                ),
              }),
              v.description('Webinar settings.'),
            ),
            v.partial(
              v.object({
                registrants_confirmation_email: v.pipe(
                  v.boolean(),
                  v.description('Send confirmation email to registrants.'),
                ),
              }),
            ),
          ]),
        ),
        start_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Webinar start time, in the format \"yyyy-MM-dd'T'HH:mm:ss'Z'.\" Should be in GMT time. In the format \"yyyy-MM-dd'T'HH:mm:ss.\" This should be in local time and the timezone should be specified. Only used for scheduled webinars and recurring webinars with a fixed time.",
            ),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
            ),
          ),
        ),
        topic: v.optional(v.pipe(v.string(), v.description('Webinar topic.'))),
        tracking_fields: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  field: v.pipe(v.string(), v.description('Tracking fields type')),
                  value: v.pipe(v.string(), v.description('Tracking fields value')),
                }),
              ),
            ),
            v.description('Tracking fields'),
          ),
        ),
        type: v.pipe(
          v.optional(v.union([v.literal(5), v.literal(6), v.literal(9)]), 5),
          v.description(
            'Webinar Types:<br>`5` - webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
          ),
        ),
      }),
      v.description('Base webinar object for sessions.'),
    ),
    v.description('Webinar object'),
  ),
  v.metadata({ ref: 'WebinarUpdate' }),
)

export type WebinarUpdate = v.InferOutput<typeof WebinarUpdateSchema>

export const ZoomRoomSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        account_type: v.pipe(v.string(), v.description('Zoom room email type.')),
        calender_name: v.pipe(v.string(), v.description('Zoom calendar name.')),
        camera: v.pipe(v.string(), v.description('Zoom room camera.')),
        device_ip: v.pipe(v.string(), v.description('Zoom room device IP.')),
        email: v.pipe(v.string(), v.description('Zoom room email.')),
        health: v.string(),
        id: v.pipe(v.string(), v.description('Zoom room ID.')),
        issues: v.pipe(v.array(v.string()), v.description('Zoom Room issues.')),
        last_start_time: v.pipe(v.string(), v.description('Zoom room last start time.')),
        location: v.pipe(v.string(), v.description('Zoom room location.')),
        microphone: v.pipe(v.string(), v.description('Zoom room microphone.')),
        room_name: v.pipe(v.string(), v.description('Zoom room name.')),
        speaker: v.pipe(v.string(), v.description('Zoom room speaker.')),
        status: v.pipe(v.string(), v.description('Zoom room status.')),
      }),
    ),
    v.description('Zoom room.'),
  ),
  v.metadata({ ref: 'ZoomRoom' }),
)

export type ZoomRoom = v.InferOutput<typeof ZoomRoomSchema>

export const ZoomRoomListSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.pipe(
        v.object({
          next_page_token: v.optional(v.string()),
          page_count: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of pages returned for the request made.'),
            ),
          ),
          page_number: v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 1),
            v.description('The page number of the current results.'),
          ),
          page_size: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
            v.description('The number of records returned with a single API call.'),
          ),
          total_records: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The total number of all the records available across pages.'),
            ),
          ),
        }),
        v.description('Pagination Object.'),
      ),
      v.partial(
        v.object({
          zoom_rooms: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    account_type: v.pipe(v.string(), v.description('Zoom room email type.')),
                    calender_name: v.pipe(v.string(), v.description('Zoom calendar name.')),
                    camera: v.pipe(v.string(), v.description('Zoom room camera.')),
                    device_ip: v.pipe(v.string(), v.description('Zoom room device IP.')),
                    email: v.pipe(v.string(), v.description('Zoom room email.')),
                    health: v.string(),
                    id: v.pipe(v.string(), v.description('Zoom room ID.')),
                    issues: v.pipe(v.array(v.string()), v.description('Zoom Room issues.')),
                    last_start_time: v.pipe(
                      v.string(),
                      v.description('Zoom room last start time.'),
                    ),
                    location: v.pipe(v.string(), v.description('Zoom room location.')),
                    microphone: v.pipe(v.string(), v.description('Zoom room microphone.')),
                    room_name: v.pipe(v.string(), v.description('Zoom room name.')),
                    speaker: v.pipe(v.string(), v.description('Zoom room speaker.')),
                    status: v.pipe(v.string(), v.description('Zoom room status.')),
                  }),
                ),
                v.description('Zoom room.'),
              ),
            ),
            v.description('Array of Zoom Rooms'),
          ),
        }),
      ),
    ]),
    v.description('Zoom Room List'),
  ),
  v.metadata({ ref: 'ZoomRoomList' }),
)

export type ZoomRoomList = v.InferOutput<typeof ZoomRoomListSchema>

export const AuthenticationusersettingsSchema = v.pipe(
  v.union([
    v.pipe(
      v.partial(
        v.object({
          authentication_option: v.pipe(
            v.partial(
              v.object({
                action: v.pipe(
                  v.picklist(['update', 'delete', 'add']),
                  v.description(
                    'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                  ),
                ),
                default_option: v.pipe(
                  v.boolean(),
                  v.description(
                    'Specify whether you would like to set this authentication option as the default option or not.',
                  ),
                ),
                domains: v.pipe(
                  v.string(),
                  v.description(
                    'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to join your meetings or webinars. ',
                  ),
                ),
                id: v.pipe(
                  v.string(),
                  v.description(
                    ' Authentication ID. You can get the ID from Get User Settings API with query parameter `option` set to `meeting_authentication`.<br><br>\n Use this field or the `name` field to identify the associated authentication option that you would like to update.',
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Unique name for the authentication option.'),
                ),
                type: v.pipe(
                  v.picklist(['enforce_login', 'enforce_login_with_domains']),
                  v.description(
                    ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.',
                  ),
                ),
              }),
            ),
            v.description('Meeting Authentication Options'),
          ),
          meeting_authentication: v.pipe(
            v.boolean(),
            v.description(
              'If set to "true", only authenticated users can join meetings. The method for authentication can be defined in the "authentication_option". ',
            ),
          ),
        }),
      ),
      v.description(
        'Set/ update [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars).<br><br> The authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
      ),
    ),
    v.pipe(
      v.partial(
        v.object({
          authentication_option: v.pipe(
            v.partial(
              v.object({
                action: v.pipe(
                  v.picklist(['update', 'delete', 'add']),
                  v.description(
                    'Specify the action that you would like to take via this API request:<br>\n\n* `update`: Choose this value if you are updating an existing authentication option.\n* `show` : Choose this value if you would like this option to be one of the authentication options that the host can use for sharing the recording settings. \n* `hide`:  Choose this value if you would like this option to not be made available to the host for recording sharing settings.  ',
                  ),
                ),
                default_option: v.pipe(
                  v.boolean(),
                  v.description(
                    'Specify whether you would like to set this authentication option as the default option or not.',
                  ),
                ),
                domains: v.pipe(
                  v.string(),
                  v.description(
                    'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to view the recordings. ',
                  ),
                ),
                id: v.pipe(
                  v.string(),
                  v.description(
                    ' Authentication ID. You can get the ID from Get User Settings API with query parameter `option` set to `recording_authentication`.<br><br>\n\nUse this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Unique name for the authentication option.'),
                ),
                type: v.pipe(
                  v.picklist(['internally', 'enforce_login', 'enforce_login_with_domains']),
                  v.description(
                    'Specify one authentication type that is to be associated with this authentication configuration:<br>\n* `internally`: This option allows you specify a rule that only signed in users within your account can view the recording.<br>\n * `enforce_login`: This option allows any users to view the recording, as long as they are signed into their Zoom account.<br>\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can view the recording. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.\n\n',
                  ),
                ),
              }),
            ),
            v.description('Specify the authentication options for this account.'),
          ),
          recording_authentication: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, only authenticated users can view the cloud recordings.<br><br>\nThe authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
            ),
          ),
        }),
      ),
      v.description(
        'Set/Update [authentication profile for Cloud Recordings](https://support.zoom.us/hc/en-us/articles/360037756671-Authentication-Profiles-for-Cloud-Recordings).',
      ),
    ),
  ]),
  v.metadata({ ref: 'authenticationusersettings' }),
)

export type Authenticationusersettings = v.InferOutput<typeof AuthenticationusersettingsSchema>

export const CreateWebinarSchema = v.pipe(
  v.pipe(
    v.object({
      agenda: v.optional(v.pipe(v.string(), v.description('Webinar description.'))),
      duration: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Webinar duration (minutes). Used for scheduled webinars only.'),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Webinar passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !]. Max of 10 characters.\n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n',
          ),
        ),
      ),
      recurrence: v.optional(
        v.pipe(
          v.object({
            end_date_time: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
                ),
              ),
            ),
            end_times: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
              v.description(
                'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
              ),
            ),
            monthly_day: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
                ),
              ),
            ),
            monthly_week: v.optional(
              v.pipe(
                v.union([v.literal(-1), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
                v.description(
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
                ),
              ),
            ),
            monthly_week_day: v.optional(
              v.pipe(
                v.union([
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                ]),
                v.description(
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
                ),
              ),
            ),
            repeat_interval: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
                ),
              ),
            ),
            type: v.pipe(
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
              v.description(
                'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
              ),
            ),
            weekly_days: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
                ),
              ),
            ),
          }),
          v.description(
            'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
          ),
        ),
      ),
      settings: v.optional(
        v.pipe(
          v.object({
            allow_multiple_devices: v.optional(
              v.pipe(v.boolean(), v.description('Allow attendees to join from multiple devices.')),
            ),
            alternative_hosts: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Alternative host emails or IDs. Multiple values separated by comma.',
                ),
              ),
            ),
            approval_type: v.pipe(
              v.optional(v.union([v.literal(0), v.literal(1), v.literal(2)]), 2),
              v.description(
                'The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              ),
            ),
            attendees_and_panelists_reminder_email_notification: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                      ),
                    ),
                    type: v.pipe(
                      v.union([
                        v.literal(0),
                        v.literal(1),
                        v.literal(2),
                        v.literal(3),
                        v.literal(4),
                        v.literal(5),
                        v.literal(6),
                        v.literal(7),
                      ]),
                      v.description(
                        '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                      ),
                    ),
                  }),
                ),
                v.description('Send reminder email to attendees and panelists.'),
              ),
            ),
            audio: v.pipe(
              v.optional(v.picklist(['both', 'telephony', 'voip']), 'both'),
              v.description(
                'Determine how participants can join the audio portion of the meeting.',
              ),
            ),
            authentication_domains: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the Webinar. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
                ),
              ),
            ),
            authentication_option: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Specify the authentication type for users to join a Webinar with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
                ),
              ),
            ),
            auto_recording: v.pipe(
              v.optional(v.picklist(['local', 'cloud', 'none']), 'none'),
              v.description(
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              ),
            ),
            close_registration: v.optional(
              v.pipe(v.boolean(), v.description('Close registration after event date.')),
            ),
            contact_email: v.optional(
              v.pipe(v.string(), v.description('Contact email for registration')),
            ),
            contact_name: v.optional(
              v.pipe(v.string(), v.description('Contact name for registration')),
            ),
            email_language: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
                ),
              ),
            ),
            enforce_login: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Only signed-in users can join this meeting. \n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "meeting_authentication", "authentication_option" and/or "authentication_domains" fields to establish the authentication mechanism for this Webinar. ',
                ),
              ),
            ),
            enforce_login_domains: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Only signed-in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "authentication_domains" field for this Webinar. ',
                ),
              ),
            ),
            follow_up_absentees_email_notification: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                      ),
                    ),
                    type: v.pipe(
                      v.union([
                        v.literal(0),
                        v.literal(1),
                        v.literal(2),
                        v.literal(3),
                        v.literal(4),
                        v.literal(5),
                        v.literal(6),
                        v.literal(7),
                      ]),
                      v.description(
                        '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                      ),
                    ),
                  }),
                ),
                v.description('Send follow-up email to absentees.'),
              ),
            ),
            follow_up_attendees_email_notification: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                      ),
                    ),
                    type: v.pipe(
                      v.union([
                        v.literal(0),
                        v.literal(1),
                        v.literal(2),
                        v.literal(3),
                        v.literal(4),
                        v.literal(5),
                        v.literal(6),
                        v.literal(7),
                      ]),
                      v.description(
                        '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                      ),
                    ),
                  }),
                ),
                v.description('Send follow-up email to attendees.'),
              ),
            ),
            global_dial_in_countries: v.optional(
              v.pipe(v.array(v.string()), v.description('List of global dial-in countries')),
            ),
            hd_video: v.pipe(v.optional(v.boolean(), false), v.description('Default to HD video.')),
            host_video: v.optional(
              v.pipe(v.boolean(), v.description('Start video when host joins webinar.')),
            ),
            meeting_authentication: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
                ),
              ),
            ),
            on_demand: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Make the webinar on-demand'),
            ),
            panelists_invitation_email_notification: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
                ),
              ),
            ),
            panelists_video: v.optional(
              v.pipe(v.boolean(), v.description('Start video when panelists join webinar.')),
            ),
            post_webinar_survey: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  "Zoom will open a survey page in attendees' browsers after leaving the webinar",
                ),
              ),
            ),
            practice_session: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Enable practice session.'),
            ),
            question_and_answer: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    allow_anonymous_questions: v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                      ),
                    ),
                    answer_questions: v.pipe(
                      v.picklist(['only', 'all']),
                      v.description(
                        'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                      ),
                    ),
                    attendees_can_comment: v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                      ),
                    ),
                    attendees_can_upvote: v.pipe(
                      v.boolean(),
                      v.description(
                        '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                      ),
                    ),
                    enable: v.pipe(
                      v.boolean(),
                      v.description(
                        "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                      ),
                    ),
                  }),
                ),
                v.description(
                  "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                ),
              ),
            ),
            registrants_email_notification: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
                ),
              ),
            ),
            registrants_restrict_number: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20000)), 0),
              v.description(
                'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
              ),
            ),
            registration_type: v.pipe(
              v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
              v.description(
                'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
              ),
            ),
            show_share_button: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Show social share buttons on the registration page.'),
              ),
            ),
            survey_url: v.optional(
              v.pipe(v.string(), v.description('Survey url for post webinar survey')),
            ),
          }),
          v.description('Create Webinar settings.'),
        ),
      ),
      start_time: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
          ),
        ),
      ),
      timezone: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
          ),
        ),
      ),
      topic: v.optional(v.pipe(v.string(), v.description('Webinar topic.'))),
      tracking_fields: v.optional(
        v.pipe(
          v.array(
            v.object({
              field: v.pipe(v.string(), v.description('Tracking fields type')),
              value: v.optional(v.pipe(v.string(), v.description('Tracking fields value'))),
            }),
          ),
          v.description('Tracking fields'),
        ),
      ),
      type: v.pipe(
        v.optional(v.union([v.literal(5), v.literal(6), v.literal(9)]), 5),
        v.description(
          'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
        ),
      ),
    }),
    v.description('Base webinar object for sessions.'),
  ),
  v.metadata({ ref: 'create_webinar' }),
)

export type CreateWebinar = v.InferOutput<typeof CreateWebinarSchema>

export const ListmeetingmetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        custom_keys: v.pipe(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  key: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(64)),
                    v.description('Custom key associated with the meeting.'),
                  ),
                  value: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description('Value of the custom key associated with the meeting.'),
                  ),
                }),
              ),
            ),
            v.maxLength(10),
          ),
          v.description('Custom keys and values assigned to the meeting.'),
        ),
        dept: v.pipe(v.string(), v.description('Department of the host.')),
        duration: v.pipe(
          v.string(),
          v.description(
            'Meeting duration. Formatted as hh:mm:ss, for example: `16:08` for 16 minutes and 8 seconds.',
          ),
        ),
        email: v.pipe(v.string(), v.description('Email address of the host.')),
        end_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Meeting end time.'),
        ),
        has_3rd_party_audio: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
          ),
        ),
        has_pstn: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not the PSTN was used in the meeting.'),
        ),
        has_recording: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not the recording feature was used in the meeting. '),
        ),
        has_screen_share: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not screenshare feature was used in the meeting.'),
        ),
        has_sip: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not someone joined the meeting using SIP.'),
        ),
        has_video: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not video was used in the meeting.'),
        ),
        has_voip: v.pipe(
          v.boolean(),
          v.description('Indicates whether or not VoIP was used in the meeting.'),
        ),
        host: v.pipe(v.string(), v.description('Host display name.')),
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
            '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
          ),
        ),
        in_room_participants: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of Zoom Room participants in the meeting.'),
        ),
        participants: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Meeting participant count.'),
        ),
        start_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Meeting start time.'),
        ),
        topic: v.pipe(v.string(), v.description('Meeting topic.')),
        tracking_fields: v.pipe(
          v.array(
            v.partial(
              v.object({
                field: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(64)),
                  v.description('Label of the tracking field.'),
                ),
                value: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(256)),
                  v.description('Value of the tracking field.'),
                ),
              }),
            ),
          ),
          v.description('Tracking fields and values assigned to the meeting.'),
        ),
        user_type: v.pipe(v.string(), v.description('License type of the user.')),
        uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
          ),
        ),
      }),
    ),
    v.description('Meeting metric details.'),
  ),
  v.metadata({ ref: 'listmeetingmetrics' }),
)

export type Listmeetingmetrics = v.InferOutput<typeof ListmeetingmetricsSchema>

export const RecurrenceWebinarSchema = v.pipe(
  v.pipe(
    v.object({
      end_date_time: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
          ),
        ),
      ),
      end_times: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.maxValue(365)), 1),
        v.description(
          'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
        ),
      ),
      monthly_day: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
          ),
        ),
      ),
      monthly_week: v.optional(
        v.pipe(
          v.union([v.literal(-1), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          v.description(
            "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
          ),
        ),
      ),
      monthly_week_day: v.optional(
        v.pipe(
          v.union([
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
          ]),
          v.description(
            "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
          ),
        ),
      ),
      repeat_interval: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
          ),
        ),
      ),
      type: v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
        v.description(
          'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
        ),
      ),
      weekly_days: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
          ),
        ),
      ),
    }),
    v.description(
      'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
    ),
  ),
  v.metadata({ ref: 'recurrence-webinar' }),
)

export type RecurrenceWebinar = v.InferOutput<typeof RecurrenceWebinarSchema>

export const TspGlobalDialInSchema = v.pipe(
  v.partial(
    v.object({
      audio_url: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(512)),
        v.description(
          'The global dial-in URL for a TSP enabled account. The URL must be valid with a max-length of 512 characters.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'tsp-global-dial-in' }),
)

export type TspGlobalDialIn = v.InferOutput<typeof TspGlobalDialInSchema>

export const AccountIdParamsSchema = resolver(v.string())
export const DeviceIdParamsSchema = resolver(v.string())
export const FeedbackIdParamsSchema = resolver(v.string())
export const FromDateParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
)
export const GroupIdParamsSchema = resolver(v.string())
export const LoginTypeParamsSchema = resolver(v.picklist(['0', '1', '99', '100', '101']))
export const McParamsSchema = resolver(v.optional(v.string(), 'false'))
export const MeetingIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const MeetingId4MetricsParamsSchema = resolver(v.string())
export const MeetingId4RecordingParamsSchema = resolver(v.string())
export const MeetingIdNumberParamsSchema = resolver(v.string())
export const MeetingTypeParamsSchema = resolver(
  v.optional(v.picklist(['scheduled', 'live', 'upcoming']), 'live'),
)
export const MeetingTypePastParamsSchema = resolver(
  v.optional(v.picklist(['past', 'pastOne', 'live']), 'live'),
)
export const MeetingTypePast2ParamsSchema = resolver(
  v.optional(v.picklist(['past', 'pastOne', 'live']), 'live'),
)
export const MeetingTypePast3ParamsSchema = resolver(
  v.optional(v.picklist(['past', 'pastOne', 'live']), 'live'),
)
export const MeetingUUIDParamsSchema = resolver(v.string())
export const MemberIdParamsSchema = resolver(v.string())
export const NextPageTokenParamsSchema = resolver(v.string())
export const OccurrenceIdParamsSchema = resolver(v.string())
export const PageNumberParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      '1',
    ),
    v.metadata({ default: 1 }),
  ),
)
export const PageSizeParamsSchema = resolver(
  v.pipe(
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
)
export const PageSize4QosParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 10 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(10),
      ),
      '1',
    ),
    v.metadata({ default: 1 }),
  ),
)
export const PageTokenParamsSchema = resolver(v.string())
export const ParticipantIdParamsSchema = resolver(v.string())
export const RecordingDeleteActionParamsSchema = resolver(
  v.optional(v.picklist(['trash', 'delete']), 'trash'),
)
export const RecordingIdParamsSchema = resolver(v.string())
export const RegistrantIdParamsSchema = resolver(v.string())
export const RegistrantStatusParamsSchema = resolver(
  v.optional(v.picklist(['pending', 'approved', 'denied']), 'approved'),
)
export const RoleIdParamsSchema = resolver(v.string())
export const SessionIdParamsSchema = resolver(v.string())
export const TSPIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', enum: [1, 2] }),
    v.transform((input) => Number(input)),
    v.union([v.literal(1), v.literal(2)]),
  ),
)
export const ToDateParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
)
export const TrackingSourceIdParamsSchema = resolver(v.string())
export const TransferEmailParamsSchema = resolver(v.string())
export const TransferMeetingParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const TransferRecordingParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const TransferWebinarParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const TrashParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const UserIdParamsSchema = resolver(v.string())
export const WebhookIdParamsSchema = resolver(v.string())
export const WebinarIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const WebinarId4MetricsParamsSchema = resolver(v.string())
export const WebinarTypePastParamsSchema = resolver(
  v.optional(v.picklist(['past', 'live']), 'live'),
)
export const WebinarTypePast2ParamsSchema = resolver(
  v.optional(v.picklist(['past', 'live']), 'live'),
)
export const WebinarUUIDParamsSchema = resolver(v.string())
export const ZoomRoomIdParamsSchema = resolver(v.string())
export const TrashTypeParamsSchema = resolver(v.optional(v.string(), 'meeting_recordings'))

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
    'application/json': { schema: resolver(v.partial(v.object({ action: v.literal('recover') }))) },
    'multipart/form-data': {
      schema: resolver(v.partial(v.object({ action: v.literal('recover') }))),
    },
  },
  required: true,
  'x-examples': { 'application/json': { action: 'recover' } },
}
export const UpdateChannelBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.object({ name: v.pipe(v.string(), v.description('A new name for the channel.')) }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        v.object({ name: v.pipe(v.string(), v.description('A new name for the channel.')) }),
      ),
    },
  },
  'x-examples': { 'application/json': { name: 'Share happiness channel' } },
}
export const UploadVBRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        v.partial(
          v.object({ file: v.pipe(v.string(), v.description("Provide the file's path here.")) }),
        ),
      ),
    },
  },
}
