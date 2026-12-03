import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const automationHandler = new Hono()
  .get(
    '/automation/catalog',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(
            Schema.Literals([
              'contacts',
              'messaging',
              'forms',
              'ecommerce',
              'email',
              'whatsapp',
              'webhooks',
              'automations',
              'conversations',
              'wallet',
              'deals',
              'meetings',
              'quote',
              'loyalty',
              'phone',
              'website',
              'payment',
              'push',
              'product',
              'custom',
              'conditions',
              'crm',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/catalog/:type/schema',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.String.check(Schema.isPattern(/^[a-z][a-z0-9_]{0,63}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/workflows',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          status: Schema.optionalKey(Schema.Literals(['active', 'pause', 'inactive'])),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(100n),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          ),
          triggerTypes: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/workflows',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'Name of the automation, as shown in Brevo. 1 to 255 characters.',
            jsonSchemaExamples: ['Welcome series'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional internal description of the automation',
              jsonSchemaExamples: ['Welcomes new newsletter subscribers'],
            }),
          ),
          reentry: Schema.optionalKey(
            Schema.Struct({
              allowed: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
                }),
              ),
              delay: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
                }),
              ),
            }).annotate({
              description:
                'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
            }),
          ),
          triggers: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                type: Schema.Literals([
                  'added_to_lists',
                  'order_created',
                  'cart_updated',
                  'custom_event',
                  'contact_match_one_segment',
                  'anniversary',
                  'page_visited',
                  'removed_from_lists',
                  'manual_trigger',
                ]).annotate({
                  description: 'Trigger type, as listed by `GET /automation/catalog`',
                }),
                lists: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                      ).annotate({ description: 'List ID' }),
                      name: Schema.String.annotate({
                        description:
                          "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                      }),
                    }),
                  ).annotate({
                    description:
                      'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
                  }),
                ),
                event_name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({
                    description:
                      'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
                  }),
                ),
                segment: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                    ).annotate({ description: 'Segment ID' }),
                    name: Schema.String.annotate({ description: 'Segment name' }),
                  }).annotate({
                    description:
                      'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
                  }),
                ),
                schedule: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
                  }),
                ),
                attribute: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
                  }),
                ),
                when: Schema.optionalKey(
                  Schema.Literals(['same_day', 'before_the_date', 'after_the_date']).annotate({
                    description:
                      'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
                  }),
                ),
                offset: Schema.optionalKey(
                  Schema.Struct({
                    duration: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                    ).annotate({ description: 'How many units before or after the date' }),
                    unit: Schema.Literals(['day', 'week', 'month']).annotate({
                      description: 'Unit of duration',
                    }),
                  }).annotate({
                    description:
                      'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'type',
                    'lists',
                    'event_name',
                    'segment',
                    'schedule',
                    'attribute',
                    'when',
                    'offset',
                  ].includes(key),
                ),
              ),
            ),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(3))
            .annotate({
              description:
                'What starts the automation: 1 to 3 trigger objects, each type at most once. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
            }),
          steps: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,32}$/)).annotate({
                  description:
                    'Your label for this step, unique in the request. 1 to 32 letters, digits, _ or -. Not stored; Brevo assigns the real step IDs.',
                  jsonSchemaExamples: ['mail'],
                }),
                type: Schema.Literals([
                  'send_email',
                  'time_delay',
                  'add_to_list',
                  'remove_from_list',
                  'update_contact_attribute',
                  'call_webhook',
                  'send_sms',
                  'delete_contact',
                  'blocklist_contact',
                  'start_another_workflow',
                  'go_to_step',
                  'percentage_split',
                ]).annotate({ description: 'Step type, as listed by `GET /automation/catalog`' }),
                next: Schema.NullOr(Schema.String).annotate({
                  description:
                    'The id of the step that runs after this one, or null for the last step. Always send it.',
                }),
                send_email: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
                  }),
                ),
                time_delay: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
                  }),
                ),
                add_to_list: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                  }),
                ),
                remove_from_list: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                  }),
                ),
                update_contact_attribute: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
                  }),
                ),
                call_webhook: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
                  }),
                ),
                send_sms: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
                  }),
                ),
                delete_contact: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
                  }),
                ),
                blocklist_contact: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
                  }),
                ),
                start_another_workflow: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
                  }),
                ),
                go_to_step: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
                  }),
                ),
                percentage_split: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'id',
                    'type',
                    'next',
                    'send_email',
                    'time_delay',
                    'add_to_list',
                    'remove_from_list',
                    'update_contact_attribute',
                    'call_webhook',
                    'send_sms',
                    'delete_contact',
                    'blocklist_contact',
                    'start_another_workflow',
                    'go_to_step',
                    'percentage_split',
                  ].includes(key),
                ),
              ),
            ),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({
              description:
                'What the automation does, 1 to 50 step objects, one after the other, divided into paths by a percentage_split: `{"id": "<your label>", "type": "<step type>", "<step type>": {<fields>}, "next": "<label of the next step>" or null}`. `id` is your own label (letters, digits, _ or -, unique), `next` is required: another step\'s id, or null for the last step of a path. A step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/workflows/validate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'Name of the automation, as shown in Brevo. 1 to 255 characters.',
            jsonSchemaExamples: ['Welcome series'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional internal description of the automation',
              jsonSchemaExamples: ['Welcomes new newsletter subscribers'],
            }),
          ),
          reentry: Schema.optionalKey(
            Schema.Struct({
              allowed: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
                }),
              ),
              delay: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
                }),
              ),
            }).annotate({
              description:
                'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
            }),
          ),
          triggers: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
                    description:
                      'Only with `workflow_id` (a dry run of an edit). The integer id of an existing trigger, as `GET /automation/workflows/{workflowId}` returns it, keeps that trigger. Without an id, or with a text label, the trigger is new. With `workflow_id`, a label written as a whole number, such as "3", is the id 3: it names the existing trigger 3, or is refused with `unknown_trigger_id`.',
                    jsonSchemaExamples: [1],
                  }),
                ),
                type: Schema.Literals([
                  'added_to_lists',
                  'order_created',
                  'cart_updated',
                  'custom_event',
                  'contact_match_one_segment',
                  'anniversary',
                  'page_visited',
                  'removed_from_lists',
                  'manual_trigger',
                ]).annotate({
                  description: 'Trigger type, as listed by `GET /automation/catalog`',
                }),
                lists: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                      ).annotate({ description: 'List ID' }),
                      name: Schema.String.annotate({
                        description:
                          "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                      }),
                    }),
                  ).annotate({
                    description:
                      'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
                  }),
                ),
                event_name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({
                    description:
                      'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
                  }),
                ),
                segment: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                    ).annotate({ description: 'Segment ID' }),
                    name: Schema.String.annotate({ description: 'Segment name' }),
                  }).annotate({
                    description:
                      'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
                  }),
                ),
                schedule: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
                  }),
                ),
                attribute: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
                  }),
                ),
                when: Schema.optionalKey(
                  Schema.Literals(['same_day', 'before_the_date', 'after_the_date']).annotate({
                    description:
                      'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
                  }),
                ),
                offset: Schema.optionalKey(
                  Schema.Struct({
                    duration: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                    ).annotate({ description: 'How many units before or after the date' }),
                    unit: Schema.Literals(['day', 'week', 'month']).annotate({
                      description: 'Unit of duration',
                    }),
                  }).annotate({
                    description:
                      'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'id',
                    'type',
                    'lists',
                    'event_name',
                    'segment',
                    'schedule',
                    'attribute',
                    'when',
                    'offset',
                  ].includes(key),
                ),
              ),
            ),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(3))
            .annotate({
              description:
                'What starts the automation: 1 to 3 trigger objects, each type at most once. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
            }),
          steps: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
                  description:
                    'Your label for this step, unique in the request. 1 to 32 letters, digits, _ or -. Not stored; Brevo assigns the real step IDs. With `workflow_id` (a dry run of an edit), the integer id of an existing step, as `GET /automation/workflows/{workflowId}` returns it, keeps that step; a text label adds a new step. With `workflow_id`, a label written as a whole number, such as "3", is not a label: it is the id 3, which names the existing step 3 of `workflow_id`, or is refused with `unknown_step_id` when the workflow has no step 3.',
                  jsonSchemaExamples: ['mail'],
                }),
                type: Schema.Literals([
                  'send_email',
                  'time_delay',
                  'add_to_list',
                  'remove_from_list',
                  'update_contact_attribute',
                  'call_webhook',
                  'send_sms',
                  'delete_contact',
                  'blocklist_contact',
                  'start_another_workflow',
                  'go_to_step',
                  'percentage_split',
                ]).annotate({ description: 'Step type, as listed by `GET /automation/catalog`' }),
                next: Schema.Union([
                  Schema.NullOr(Schema.Number.check(Schema.isInt())),
                  Schema.NullOr(Schema.String),
                ]).annotate({
                  description:
                    'The id or label of the step that runs after this one, or null for the last step. Always send it. With `workflow_id`, an integer refers to an existing step.',
                }),
                send_email: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
                  }),
                ),
                time_delay: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
                  }),
                ),
                add_to_list: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                  }),
                ),
                remove_from_list: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                  }),
                ),
                update_contact_attribute: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
                  }),
                ),
                call_webhook: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
                  }),
                ),
                send_sms: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
                  }),
                ),
                delete_contact: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
                  }),
                ),
                blocklist_contact: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
                  }),
                ),
                start_another_workflow: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
                  }),
                ),
                go_to_step: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
                  }),
                ),
                percentage_split: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'id',
                    'type',
                    'next',
                    'send_email',
                    'time_delay',
                    'add_to_list',
                    'remove_from_list',
                    'update_contact_attribute',
                    'call_webhook',
                    'send_sms',
                    'delete_contact',
                    'blocklist_contact',
                    'start_another_workflow',
                    'go_to_step',
                    'percentage_split',
                  ].includes(key),
                ),
              ),
            ),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({
              description:
                'What the automation does, 1 to 50 step objects, one after the other, divided into paths by a percentage_split: `{"id": "<your label>", "type": "<step type>", "<step type>": {<fields>}, "next": "<label of the next step>" or null}`. `id` is your own label (letters, digits, _ or -, unique), `next` is required: another step\'s id, or null for the last step of a path. A step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
            }),
          version: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Only with `workflow_id`, and then required. The `version` that `GET /automation/workflows/{workflowId}` returned. Refused without `workflow_id`.',
            }),
          ),
          confirm_contact_exit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Only with `workflow_id`. True to accept that the contacts waiting on the removed steps leave the automation. Refused without `workflow_id`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/workflows/:workflowId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literal('request')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation/workflows/:workflowId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'Name of the automation, as shown in Brevo. 1 to 255 characters.',
            jsonSchemaExamples: ['Welcome series'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional internal description of the automation. The edit is a full replace, so leaving it out removes the stored description; `GET /automation/workflows/{workflowId}` with `format` request includes it in `request` when the automation has one, so keep it to keep it.',
              jsonSchemaExamples: ['Welcomes new newsletter subscribers'],
            }),
          ),
          reentry: Schema.optionalKey(
            Schema.Struct({
              allowed: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Contacts can enter the automation again. Omitted or false = each contact runs this workflow at most once, ever.',
                }),
              ),
              delay: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Minimum time before a contact can enter again, one ISO 8601 unit such as P1D',
                }),
              ),
            }).annotate({
              description:
                'Optional. Whether a contact can enter the automation again: `{"allowed": true, "delay": "P1D"}`. Omitted = each contact runs this workflow at most once, ever. Set allowed:true (optionally delay) for recurring intents like every order/visit/week/year. `delay` is one ISO 8601 unit (P1M, P2W, P3D, PT5H, PT30M, at most 12 months), the minimum time before the same contact can enter again. Send `delay` only with `allowed: true`; it is refused otherwise. Without `allowed: true`, validate and create return a `reentry_recommended` warning for each order_created, cart_updated, page_visited, contact_match_one_segment or anniversary trigger.\n',
            }),
          ),
          triggers: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
                    description:
                      'Optional. The integer id of an existing trigger, as `GET /automation/workflows/{workflowId}` returns it, keeps that trigger. Without an id, or with a text label, the trigger is new. A label written as a whole number, such as "3", is the id 3: it names the existing trigger 3, or is refused with `unknown_trigger_id`.',
                    jsonSchemaExamples: [1],
                  }),
                ),
                type: Schema.Literals([
                  'added_to_lists',
                  'order_created',
                  'cart_updated',
                  'custom_event',
                  'contact_match_one_segment',
                  'anniversary',
                  'page_visited',
                  'removed_from_lists',
                  'manual_trigger',
                ]).annotate({
                  description: 'Trigger type, as listed by `GET /automation/catalog`',
                }),
                lists: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                      ).annotate({ description: 'List ID' }),
                      name: Schema.String.annotate({
                        description:
                          "List name. When it differs from the account's name, the account's name is stored and a list_name_replaced warning is returned.",
                      }),
                    }),
                  ).annotate({
                    description:
                      'added_to_lists and removed_from_lists only. Lists that start the automation when a contact is added to one of them (added_to_lists) or removed from one of them (removed_from_lists), each `{"id", "name"}` from `GET /contacts/lists`.',
                  }),
                ),
                event_name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({
                    description:
                      'custom_event only. Name of the custom event, at most 100 characters; one of `event_names` from `GET /automation/catalog`.',
                  }),
                ),
                segment: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                    ).annotate({ description: 'Segment ID' }),
                    name: Schema.String.annotate({ description: 'Segment name' }),
                  }).annotate({
                    description:
                      'contact_match_one_segment only. The segment, `{"id", "name"}` from `GET /contacts/segments`.',
                  }),
                ),
                schedule: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'contact_match_one_segment and anniversary. When the trigger runs. `time` (24-hour H:MM or HH:MM, for example 9:00, 09:00 or 14:30) and `timezone` (IANA, for example Europe/Paris) are required. contact_match_one_segment also takes `interval` (daily, weekly, monthly, yearly; daily when omitted) and only the fields that interval uses: daily `weekdays_only`; weekly `day_of_week` (required, ISO 1=Monday ... 7=Sunday); monthly `repeat_on` (required: first_day_of_month, last_day_of_month, specific_date_of_month or specific_day_of_week); yearly `month` (required, 1 to 12) and `repeat_on`. With repeat_on specific_date_of_month, `date_of_month` (1 to 31) is required; with specific_day_of_week, `week_of_month` (first, second, third, fourth, last) and `day_of_week` are; first_day_of_month and last_day_of_month take neither. A field the interval does not use is refused with invalid_value, an explicit 0 included, and in a yearly schedule date_of_month must exist in month (at most 29 in February, 30 in April, June, September and November). Errors point at the field, for example triggers[0].schedule.day_of_week. anniversary takes only time and timezone.',
                  }),
                ),
                attribute: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "anniversary only. Name of a date attribute, from `GET /contacts/attributes`; send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account's name, and names that differ only in case are refused with invalid_value listing them.",
                  }),
                ),
                when: Schema.optionalKey(
                  Schema.Literals(['same_day', 'before_the_date', 'after_the_date']).annotate({
                    description:
                      'anniversary only. On the date, or before or after it by `offset`. Only the day and month are compared, so the trigger matches every year; a yearly send needs `reentry` allowed.',
                  }),
                ),
                offset: Schema.optionalKey(
                  Schema.Struct({
                    duration: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                    ).annotate({ description: 'How many units before or after the date' }),
                    unit: Schema.Literals(['day', 'week', 'month']).annotate({
                      description: 'Unit of duration',
                    }),
                  }).annotate({
                    description:
                      'anniversary only. Required with before_the_date and after_the_date, not used with same_day.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'id',
                    'type',
                    'lists',
                    'event_name',
                    'segment',
                    'schedule',
                    'attribute',
                    'when',
                    'offset',
                  ].includes(key),
                ),
              ),
            ),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(3))
            .annotate({
              description:
                'The whole new list of triggers, 1 to 3 trigger objects, each type at most once. A trigger with the integer `id` that `GET /automation/workflows/{workflowId}` returned keeps that trigger; a trigger without `id` (or with a text label) is new; a stored trigger the body leaves out is removed. Ids are never reused. Each object has `type` plus the fields of that type, at the top level of the object; a field the type does not use is refused. Get the fields with `GET /automation/catalog/{type}/schema`. Types and their fields: `added_to_lists` and `removed_from_lists` (`lists`: [`{"id", "name"}`] from `GET /contacts/lists`; removed_from_lists starts when a contact is removed from one of the lists, not when it is moved from one list to another); `order_created`, `cart_updated`, `page_visited` (no field); `manual_trigger` (no field: it starts only for the contacts someone adds by hand in the Brevo app once the automation is active; this API cannot add them); `custom_event` (`event_name`, one of the `event_names` that `GET /automation/catalog` lists for custom_event); `contact_match_one_segment` (`segment`: `{"id", "name"}` from `GET /contacts/segments`, `schedule`: `{"time": "9:00" (24-hour H:MM or HH:MM), "timezone": "Europe/Paris", "interval": "daily|weekly|monthly|yearly", "day_of_week": 1=Monday ... 7=Sunday (ISO), ...}`; it runs on every scheduled date, but without `reentry` allowed a contact goes through it only once); `anniversary` (`attribute`: a date attribute from `GET /contacts/attributes`, `when`: same_day|before_the_date|after_the_date, `offset`: `{"duration", "unit": day|week|month}` for before or after, `schedule`: `{"time", "timezone"}`; it compares day and month only, so it matches every year, and a yearly send, such as a birthday email, needs `reentry` allowed).\n',
            }),
          steps: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
                  description:
                    'The integer id of an existing step, as `GET /automation/workflows/{workflowId}` returns it, keeps that step; a text label (1 to 32 letters, digits, _ or -) adds a new step. Unique in the request. A label written as a whole number, such as "3", is not a label: it is the id 3, which names the existing step 3, or is refused with `unknown_step_id` when the workflow has no step 3.',
                  jsonSchemaExamples: [3],
                }),
                type: Schema.Literals([
                  'send_email',
                  'time_delay',
                  'add_to_list',
                  'remove_from_list',
                  'update_contact_attribute',
                  'call_webhook',
                  'send_sms',
                  'delete_contact',
                  'blocklist_contact',
                  'start_another_workflow',
                  'go_to_step',
                  'percentage_split',
                ]).annotate({ description: 'Step type, as listed by `GET /automation/catalog`' }),
                next: Schema.Union([
                  Schema.NullOr(Schema.Number.check(Schema.isInt())),
                  Schema.NullOr(Schema.String),
                ]).annotate({
                  description:
                    'The id (integer) or label (text) of the step that runs after this one, or null for the last step. Always send it.',
                }),
                send_email: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'send_email steps only: `{"template_id": <ID of an email template>}`, plus optional "tags" (a non-empty array of unique, non-empty strings), "frequency_cap" (true applies the account\'s email frequency cap), "send_window" (`{"timezone", "days": [{"day", "from", "to"}]}` or `{"timezone", "exact_date_time"}`) and "cc" and "bcc" (`{"contact_attribute": <exact name of a text attribute that holds an email address>}`; a unique case-insensitive match is rewritten to the account\'s name, names that differ only in case are refused with invalid_value). The template is copied for this automation.',
                  }),
                ),
                time_delay: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'time_delay steps only: `{"duration": "P2D"}`. ISO 8601 duration in months, weeks, days, hours and minutes; at least 1 minute, at most 999 minutes, hours or days and 60 months.',
                  }),
                ),
                add_to_list: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'add_to_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                  }),
                ),
                remove_from_list: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'remove_from_list steps only: `{"lists": [{"id": <list ID>, "name": "<list name>"}]}`.',
                  }),
                ),
                update_contact_attribute: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'update_contact_attribute steps only: `{"attribute", "action": "set" or "clear", "type": "text", "boolean", "category", "date", "number" or "multiple_choice"}`. "attribute" is the exact name from `GET /contacts/attributes`: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them. An attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available; Brevo default attributes such as OPT_IN or DOUBLE_OPT-IN, and user attributes starting with "_", are accepted. With set: "value" (a string for text, true or false for boolean; for category both "index", the integer option value from the attribute\'s enumeration in `GET /contacts/attributes`, which is what is written to the contact, and "value", that option\'s label, shown in the editor (if they name different options, the contact gets the index\'s option); for date with "date_mode": "custom" a date YYYY-MM-DD such as 2026-12-25, any other format is refused); "date_mode": "dynamic" writes the date the step runs and takes no value. For number, set needs "operation": "replace", "add" or "subtract" and a JSON number "value" (not negative with add or subtract); "operation" is refused on other types. For multiple_choice, set takes a non-empty array of option labels from the attribute\'s multiCategoryOptions. clear takes no value.',
                  }),
                ),
                call_webhook: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'call_webhook steps only: `{"url" (public http or https URL, at most 2048 characters, no credentials in it; localhost, private IP and cluster-internal hosts are refused), "include_contact_attributes": bool, "include_event_data": bool (sends the triggering event; when not every trigger is an event (order_created, cart_updated, custom_event, page_visited) it is accepted with an event_data_unavailable warning, and contacts that did not start from an event send no event data), "auth": {"type": "none", "basic" (username, password) or "token" (token)}, "headers": [{"key", "value"}] (at most 20; keys unique, compared ignoring case; no Authorization header with auth basic or token, which sets it)}`. Errors point at the field: auth.type, auth.username, auth.password, auth.token or headers[i].key. auth and headers are refused (not_available) when `GET /automation/catalog` lists them in call_webhook\'s `unavailable_fields`: webhook authentication is not enabled for this account. They are never returned by `GET /automation/workflows/{workflowId}`.',
                  }),
                ),
                send_sms: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'send_sms steps only: `{"sender", "content", "sms_type": "transactional" or "marketing", "unicode": bool}`, or "template_id" (an SMS template from `GET /transactionalSMS/templates`, copied for the automation) instead of "content". Optional "send_window", as for send_email. Optional US compliance, text SMS only: "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions" (the last two are used only with manage_us_compliance true). Warnings: unicode_needed when content has characters outside the GSM 7-bit alphabet and unicode is not true; us_compliance_off when organisation_prefix or unsubscribe_instructions are sent without manage_us_compliance true (they are not stored); event_data_unavailable when content uses event variables (`{{ params.* }}`) while not every trigger is an event and no event_data is set (they stay empty).',
                  }),
                ),
                delete_contact: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'delete_contact steps only: `{}` (no fields). Deletes the contact and its data from the account, which cannot be undone. It must be the last step (next null).',
                  }),
                ),
                blocklist_contact: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'blocklist_contact steps only: `{"scope": "transactional", "marketing" or "both", "senders": [sender email addresses]}`. transactional blocks transactional emails from the senders listed, marketing every marketing email, both both of them. senders is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account.',
                  }),
                ),
                start_another_workflow: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'start_another_workflow steps only: `{"workflow_id": <ID of another automation of the account>, "step_id": <optional step ID of that automation>}`. The contact moves into that automation, at its first step or at `step_id`. The target must be active when contacts reach the step, otherwise they skip it.',
                  }),
                ),
                go_to_step: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'go_to_step steps only: `{"step": <id or label of another step of this automation>}`. Jumps back to that step; it ends its path, so its own `next` is null. A contact goes through the same go_to_step at most 5 times.',
                  }),
                ),
                percentage_split: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'percentage_split steps only: `{"variants": [{"percentage": <above 0, at most one decimal>, "next": <first step of the path, or null>}]}`. Divides contacts at random between 2 or more paths whose percentages sum to 100; its own `next` is null. 2 variants on any plan, up to 10 on Enterprise and Pro plans.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'id',
                    'type',
                    'next',
                    'send_email',
                    'time_delay',
                    'add_to_list',
                    'remove_from_list',
                    'update_contact_attribute',
                    'call_webhook',
                    'send_sms',
                    'delete_contact',
                    'blocklist_contact',
                    'start_another_workflow',
                    'go_to_step',
                    'percentage_split',
                  ].includes(key),
                ),
              ),
            ),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({
              description:
                'The whole new chain of steps, 1 to 50 step objects: `{"id": <id or label>, "type": "<step type>", "<step type>": {<fields>}, "next": <id or label of the next step> or null}`. `id`: the integer id of an existing step, as `GET /automation/workflows/{workflowId}` returned it, keeps that step and the contacts waiting on it; a text label (letters, digits, _ or -, such as "reminder") adds a new step; a stored step the body leaves out is removed, and contacts waiting on it leave the automation. Ids are never reused: a new step always gets a new id, and a step sent with another type than the stored one is replaced by a new step. A send_email step sent with the template_id it already uses (as `GET /automation/workflows/{workflowId}` returns it) keeps its copy of the template; another template_id is copied again. Changing only the tags, frequency_cap, send_window, cc or bcc of a send_email step keeps its copy and updates those settings; this is refused (`unsupported_setting`) when the step\'s template is a saved template rather than the automation\'s own copy, or when it would overwrite a stored setting that `GET /automation/workflows/{workflowId}` does not return. A send_sms step sent with the template_id it already uses (as `GET /automation/workflows/{workflowId}` returns it) also keeps its copy. Unique ids; a step follows at most one other step, so paths never join again; every path ends with a step whose next is null; the only paths are the variants of a percentage_split and the only loop is a go_to_step. At least one step must not be a time_delay, and the last step cannot be a time_delay. A delete_contact step must be the last step (next null). The fields of each type go in the object named after the type; get them with `GET /automation/catalog/{type}/schema`. Types and their object: `send_email` `{"template_id", optional "tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` (an email template from `GET /smtp/templates`, or one made with `POST /smtp/templates` with the `senderId` of an active sender from `GET /senders`, which the automation sends from; it is copied for the automation; "tags": a non-empty array of unique, non-empty strings; "frequency_cap": true applies the account\'s email frequency cap to this email; "cc" and "bcc": `{"contact_attribute"}`, the exact name of a text attribute from `GET /contacts/attributes` that holds an email address, matched as for update_contact_attribute, fixed addresses are not supported; "send_window": see below); `time_delay` `{"duration": ISO 8601 such as P2D, PT2H30M, P1M, P2W}`; `add_to_list` and `remove_from_list` `{"lists": [{"id", "name"}]}` from `GET /contacts/lists`; `update_contact_attribute` `{"attribute", "action": set|clear, "type": text|boolean|category|date|number|multiple_choice, "value", "index", "date_mode": custom|dynamic, "operation": replace|add|subtract}` from `GET /contacts/attributes` (send the exact name: an exact match wins, a unique case-insensitive match is rewritten to the account\'s name, and names that differ only in case are refused with invalid_value listing them; an attribute that Brevo maintains itself, such as _LAST_EMAIL_OPEN_DATE, is refused with not_available, while Brevo default attributes such as OPT_IN, DOUBLE_OPT-IN or JOB_TITLE, and user attributes whose name starts with "_", are accepted, as in the editor; a category needs both "index", the option\'s `value` in the attribute\'s enumeration, which is what is written to the contact, and "value", that option\'s label, shown in the editor; they must name the same option, otherwise the step is refused with invalid_value; a custom date is YYYY-MM-DD, other formats are refused; a number attribute (the float type of `GET /contacts/attributes`) needs "operation" with set, and "operation" is refused on any other type: replace writes "value", a JSON number, and add or subtract change the contact\'s current value by it (not negative); a multiple_choice "value" is a non-empty array of option labels from the attribute\'s `multiCategoryOptions`; clear works for both and takes no value); `call_webhook` `{"url", "include_contact_attributes", "include_event_data", "auth", "headers"}` (include_event_data when not every trigger is an event is accepted with an event_data_unavailable warning; send `auth` or `headers` only when call_webhook in `GET /automation/catalog` has no `unavailable_fields` listing them: they are refused with `not_available` when webhook authentication is not enabled for the account); `send_sms` `{"sender", "content" or "template_id", "sms_type": transactional|marketing, optional "unicode", "send_window", "event_data", "link_tracking" (true shortens and tracks the links of the SMS, as the editor\'s link shortener does), and for a text SMS "manage_us_compliance", "organisation_prefix", "unsubscribe_instructions"}` ("template_id": an SMS template from `GET /transactionalSMS/templates`, copied for the automation, instead of "content"; it is not allowed with content or the US compliance fields, and it is refused with `not_available` when send_sms in `GET /automation/catalog` lists it in `unavailable_fields`; warnings: unicode_needed, us_compliance_off and event_data_unavailable, see the send_sms object); `delete_contact` `{}` (deletes the contact and its data, which cannot be undone; it must be the last step); `blocklist_contact` `{"scope": transactional|marketing|both, "senders": [sender email addresses]}` ("senders" is required with transactional, optional with both and refused with marketing; take them from `GET /senders`, as they are not checked against the account). `start_another_workflow` `{"workflow_id", optional "step_id"}` (moves the contact into another automation of the account, from `GET /automation/workflows`, at its first step or at "step_id", a step id of that automation as `GET /automation/workflows/{workflowId}` returns it; never this automation itself, use go_to_step for that; the target must be active when contacts reach the step, otherwise they skip it: an inactive target gives the warning destination_inactive, and an unknown one is refused with workflow_not_found or workflow_step_not_found); `go_to_step` `{"step"}` (jumps back to another step of this automation, by its id or label, not to itself or to another go_to_step; it ends its path, so its own next is null; the engine sends a contact through the same go_to_step at most 5 times; a loop with no time_delay in it gives the warning loop_without_delay); `percentage_split` `{"variants": [{"percentage", "next"}]}` (divides contacts at random between 2 or more paths: each variant has a percentage, above 0 with at most one decimal, all of them summing to 100, and "next", the id of the first step of its path or null to end that path at the split; the split\'s own next is null; 2 variants on any plan and up to 10 on Enterprise and Pro plans, more is refused with restricted_by_plan). "send_window" (send_email and send_sms) is `{"timezone": IANA such as Europe/Paris, required, and exactly one of "days": [{"day": monday ... sunday, "from": "HH:MM", "to": "HH:MM"}] (each day at most once, two-digit 24-hour times from 00:00 to 23:59, from before to; outside them the message waits for the next allowed time) or "exact_date_time": RFC 3339 such as 2026-12-24T09:00:00+01:00, in the future and at most 2 years ahead}`; without it the message is sent as soon as the contact reaches the step. "event_data" (send_email and send_sms, optional) is `{"mode": "event_triggered_automation"}` (the event that started the run) or `{"mode": "latest_event_instance", "source", "event_name"}` (the contact\'s latest event of that kind, whatever started the run; source and event_name are required and must be an event the account has, as in `GET /automation/catalog`); it is what the `{{ params.* }}` variables of the message read. Without it, a step of a workflow whose triggers are all events uses the triggering event (reading the workflow back shows it as event_triggered_automation), and other workflows get no event data. event_triggered_automation with no event trigger is accepted with the warning event_data_unavailable (the variables stay empty).\n',
            }),
          version: Schema.String.annotate({
            description:
              'Required. The `version` that `GET /automation/workflows/{workflowId}` returned for this automation (with `format` request it is also inside `request`). An automation changed since that read is refused with 409 `version_conflict`.',
            jsonSchemaExamples: ['v1.b8ae68c34cca6767f93e7a371b35a9ec'],
          }),
          confirm_contact_exit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. True to accept that the contacts waiting on the steps this edit removes leave the automation (the count is in `impact` of a dry run). Without it, such an edit of an active or paused automation is refused with 409 `contacts_would_exit`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/workflows/:workflowId/metrics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_range: Schema.optionalKey(
            Schema.Literals(['last_7_days', 'last_30_days', 'last_90_days']),
          ),
          from_date: Schema.optionalKey(Schema.String),
          to_date: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.Literal('steps')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation/workflows/:workflowId/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Literals(['active', 'pause', 'inactive']).annotate({
              description:
                'active starts the automation for real contacts; pause stops new contacts from entering while the contacts already in it continue; inactive stops it, and every contact still in it leaves the automation',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['status'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
