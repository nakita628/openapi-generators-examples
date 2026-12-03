import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CcBccEmailObjectSchema,
  FromEmailObjectSchema,
  ReplyToEmailObjectSchema,
  ToEmailArraySchema,
} from '../components'

export const mailHandler = new Hono()
  .post(
    '/mail/batch',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail/batch/:batch_id',
    sValidator('param', v.object({ batch_id: v.string() })),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mail/send',
    sValidator(
      'json',
      v.pipe(
        v.object({
          asm: v.optional(
            v.pipe(
              v.object({
                group_id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The unsubscribe group to associate with this email.'),
                ),
                groups_to_display: v.optional(
                  v.pipe(
                    v.pipe(v.array(v.pipe(v.number(), v.integer())), v.maxLength(25)),
                    v.description(
                      'An array containing the unsubscribe groups that you would like to be displayed on the unsubscribe preferences page.',
                    ),
                  ),
                ),
              }),
              v.description('An object allowing you to specify how to handle unsubscribes.'),
            ),
          ),
          attachments: v.optional(
            v.pipe(
              v.array(
                v.object({
                  content: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1)),
                    v.description('The Base64 encoded content of the attachment.'),
                  ),
                  content_id: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        "The attachment's content ID. This is used when the disposition is set to `“inline”` and the attachment is an image, allowing the file to be displayed within the body of your email.",
                      ),
                    ),
                  ),
                  disposition: v.pipe(
                    v.optional(v.picklist(['inline', 'attachment']), 'attachment'),
                    v.description(
                      "The attachment's content-disposition, specifying how you would like the attachment to be displayed. For example, `“inline”` results in the attached file are displayed automatically within the message while `“attachment”` results in the attached file require some action to be taken before it is displayed, such as opening or downloading the file.",
                    ),
                  ),
                  filename: v.pipe(v.string(), v.description("The attachment's filename.")),
                  type: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.description(
                        'The MIME type of the content you are attaching (e.g., `“text/plain”` or `“text/html”`).',
                      ),
                    ),
                  ),
                }),
              ),
              v.description(
                'An array of objects where you can specify any attachments you want to include.',
              ),
            ),
          ),
          batch_id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'An ID representing a batch of emails to be sent at the same time. Including a `batch_id` in your request allows you include this email in that batch. It also enables you to cancel or pause the delivery of that batch. For more information, see the [Cancel Scheduled Sends API](https://sendgrid.com/docs/api-reference/).',
              ),
            ),
          ),
          categories: v.optional(
            v.pipe(
              v.pipe(
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                v.maxLength(10),
                v.check((input) => new Set(input).size === input.length),
              ),
              v.description(
                'An array of category names for this message. Each category name may not exceed 255 characters. ',
              ),
            ),
          ),
          content: v.pipe(
            v.array(
              v.object({
                type: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.description(
                    'The MIME type of the content you are including in your email (e.g., `“text/plain”` or `“text/html”`).',
                  ),
                ),
                value: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.description(
                    'The actual content of the specified MIME type that you are including in your email.',
                  ),
                ),
              }),
            ),
            v.description(
              'An array where you can specify the content of your email. You can include multiple [MIME types](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of content, but you must specify at least one MIME type. To include more than one MIME type, add another object to the array containing the `type` and `value` parameters.',
            ),
          ),
          custom_args: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Values that are specific to the entire send that will be carried along with the email and its activity data.  Key/value pairs must be strings. Substitutions will not be made on custom arguments, so any string that is entered into this parameter will be assumed to be the custom argument that you would like to be used. This parameter is overridden by `custom_args` set at the personalizations level. Total `custom_args` size may not exceed 10,000 bytes.',
              ),
            ),
          ),
          from: FromEmailObjectSchema,
          headers: v.optional(
            v.pipe(
              v.object({}),
              v.description(
                'An object containing key/value pairs of header names and the value to substitute for them. The key/value pairs must be strings. You must ensure these are properly encoded if they contain unicode characters. These headers cannot be one of the reserved headers.',
              ),
            ),
          ),
          ip_pool_name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
              v.description('The IP Pool that you would like to send this email from.'),
            ),
          ),
          mail_settings: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  bypass_bounce_management: v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description('Indicates if this setting is enabled.'),
                        ),
                      }),
                    ),
                    v.description(
                      'Allows you to bypass the bounce list to ensure that the email is delivered to recipients. Spam report and unsubscribe lists will still be checked; addresses on these other lists will not receive the message. This filter cannot be combined with the `bypass_list_management` filter. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
                    ),
                  ),
                  bypass_list_management: v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description('Indicates if this setting is enabled.'),
                        ),
                      }),
                    ),
                    v.description(
                      'Allows you to bypass all unsubscribe groups and suppressions to ensure that the email is delivered to every single recipient. This should only be used in emergencies when it is absolutely necessary that every recipient receives your email. This filter cannot be combined with any other bypass filters. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
                    ),
                  ),
                  bypass_spam_management: v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description('Indicates if this setting is enabled.'),
                        ),
                      }),
                    ),
                    v.description(
                      'Allows you to bypass the spam report list to ensure that the email is delivered to recipients. Bounce and unsubscribe lists will still be checked; addresses on these other lists will not receive the message. This filter cannot be combined with the `bypass_list_management` filter. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
                    ),
                  ),
                  bypass_unsubscribe_management: v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description('Indicates if this setting is enabled.'),
                        ),
                      }),
                    ),
                    v.description(
                      'Allows you to bypass the global unsubscribe list to ensure that the email is delivered to recipients. Bounce and spam report lists will still be checked; addresses on these other lists will not receive the message. This filter applies only to global unsubscribes and will not bypass group unsubscribes. This filter cannot be combined with the `bypass_list_management` filter. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
                    ),
                  ),
                  footer: v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description('Indicates if this setting is enabled.'),
                        ),
                        html: v.pipe(v.string(), v.description('The HTML content of your footer.')),
                        text: v.pipe(
                          v.string(),
                          v.description('The plain text content of your footer.'),
                        ),
                      }),
                    ),
                    v.description(
                      'The default footer that you would like included on every email.',
                    ),
                  ),
                  sandbox_mode: v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description('Indicates if this setting is enabled.'),
                        ),
                      }),
                    ),
                    v.description(
                      'Sandbox Mode allows you to send a test email to ensure that your request body is valid and formatted correctly.',
                    ),
                  ),
                }),
              ),
              v.description(
                'A collection of different mail settings that you can use to specify how you would like this email to be handled.',
              ),
            ),
          ),
          personalizations: v.pipe(
            v.pipe(
              v.array(
                v.object({
                  bcc: v.optional(
                    v.pipe(
                      v.pipe(v.array(CcBccEmailObjectSchema), v.maxLength(1000)),
                      v.description(
                        "An array of recipients who will receive a blind carbon copy of your email. Each object in this array must contain the recipient's email address. Each object in the array may optionally contain the recipient's name.",
                      ),
                    ),
                  ),
                  cc: v.optional(
                    v.pipe(
                      v.pipe(v.array(CcBccEmailObjectSchema), v.maxLength(1000)),
                      v.description(
                        "An array of recipients who will receive a copy of your email. Each object in this array must contain the recipient's email address. Each object in the array may optionally contain the recipient's name.",
                      ),
                    ),
                  ),
                  custom_args: v.optional(
                    v.pipe(
                      v.object({}),
                      v.description(
                        'Values that are specific to this personalization that will be carried along with the email and its activity data. Substitutions will not be made on custom arguments, so any string that is entered into this parameter will be assumed to be the custom argument that you would like to be used. This field may not exceed 10,000 bytes.',
                      ),
                    ),
                  ),
                  dynamic_template_data: v.optional(
                    v.pipe(
                      v.object({}),
                      v.description(
                        'Dynamic template data is available using Handlebars syntax in Dynamic Transactional Templates. This field should be used in combination with a Dynamic Transactional Template, which can be identified by a `template_id` starting with `d-`. This field is a collection of key/value pairs following the pattern "variable_name":"value to insert".',
                      ),
                    ),
                  ),
                  from: v.optional(FromEmailObjectSchema),
                  headers: v.optional(
                    v.pipe(
                      v.object({}),
                      v.description(
                        'A collection of JSON key/value pairs allowing you to specify handling instructions for your email. You may not overwrite the following headers: `x-sg-id`, `x-sg-eid`, `received`, `dkim-signature`, `Content-Type`, `Content-Transfer-Encoding`, `To`, `From`, `Subject`, `Reply-To`, `CC`, `BCC`',
                      ),
                    ),
                  ),
                  send_at: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'A unix timestamp allowing you to specify when your email should be delivered. Scheduling delivery more than 72 hours in advance is forbidden.',
                      ),
                    ),
                  ),
                  subject: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.description(
                        'The subject of your email. See character length requirements according to [RFC 2822](http://stackoverflow.com/questions/1592291/what-is-the-email-subject-length-limit#answer-1592310).',
                      ),
                    ),
                  ),
                  substitutions: v.optional(
                    v.pipe(
                      v.object({}),
                      v.description(
                        'Substitutions allow you to insert data without using Dynamic Transactional Templates. This field should **not** be used in combination with a Dynamic Transactional Template, which can be identified by a `template_id` starting with `d-`. This field is a collection of key/value pairs following the pattern "substitution_tag":"value to substitute". The key/value pairs must be strings. These substitutions will apply to the text and html content of the body of your email, in addition to the `subject` and `reply-to` parameters. The total collective size of your substitutions may not exceed 10,000 bytes per personalization object.',
                      ),
                    ),
                  ),
                  to: ToEmailArraySchema,
                }),
              ),
              v.maxLength(1000),
            ),
            v.description(
              'An array of messages and their metadata. Each object within personalizations can be thought of as an envelope - it defines who should receive an individual message and how that message should be handled. See our [Personalizations documentation](https://sendgrid.com/docs/for-developers/sending-email/personalizations/) for examples.',
            ),
          ),
          reply_to: v.optional(ReplyToEmailObjectSchema),
          reply_to_list: v.optional(
            v.pipe(
              v.pipe(
                v.array(
                  v.object({
                    email: v.pipe(
                      v.pipe(v.string(), v.email()),
                      v.description(
                        'The email address where any replies or bounces will be returned.',
                      ),
                    ),
                    name: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'A name or title associated with the `reply_to_list` email address.',
                        ),
                      ),
                    ),
                  }),
                ),
                v.maxLength(1000),
                v.check((input) => new Set(input).size === input.length),
              ),
              v.description(
                "An array of recipients who will receive replies and/or bounces. Each object in this array must contain the recipient's email address. Each object in the array may optionally contain the recipient's name. You can either choose to use “reply_to” field or “reply_to_list” but not both.",
              ),
            ),
          ),
          send_at: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "A unix timestamp allowing you to specify when you want your email to be delivered. This may be overridden by the `send_at` parameter set at the personalizations level. Delivery cannot be scheduled more than 72 hours in advance. If you have the flexibility, it's better to schedule mail for off-peak times. Most emails are scheduled and sent at the top of the hour or half hour. Scheduling email to avoid peak times — for example, scheduling at 10:53 — can result in lower deferral rates due to the reduced traffic during off-peak times.",
              ),
            ),
          ),
          subject: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              "The global or 'message level' subject of your email. This may be overridden by subject lines set in personalizations.",
            ),
          ),
          template_id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'An email template ID. A template that contains a subject and content — either text or html — will override any subject and content values specified at the personalizations or message level.',
              ),
            ),
          ),
          tracking_settings: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  click_tracking: v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description('Indicates if this setting is enabled.'),
                        ),
                        enable_text: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates if this setting should be included in the `text/plain` portion of your email.',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Allows you to track if a recipient clicked a link in your email.',
                    ),
                  ),
                  ganalytics: v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description('Indicates if this setting is enabled.'),
                        ),
                        utm_campaign: v.pipe(
                          v.string(),
                          v.description('The name of the campaign.'),
                        ),
                        utm_content: v.pipe(
                          v.string(),
                          v.description('Used to differentiate your campaign from advertisements.'),
                        ),
                        utm_medium: v.pipe(
                          v.string(),
                          v.description('Name of the marketing medium. (e.g. Email)'),
                        ),
                        utm_source: v.pipe(
                          v.string(),
                          v.description(
                            'Name of the referrer source. (e.g. Google, SomeDomain.com, or Marketing Email)',
                          ),
                        ),
                        utm_term: v.pipe(
                          v.string(),
                          v.description('Used to identify any paid keywords.'),
                        ),
                      }),
                    ),
                    v.description('Allows you to enable tracking provided by Google Analytics.'),
                  ),
                  open_tracking: v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description('Indicates if this setting is enabled.'),
                        ),
                        substitution_tag: v.pipe(
                          v.string(),
                          v.description(
                            'Allows you to specify a substitution tag that you can insert in the body of your email at a location that you desire. This tag will be replaced by the open tracking pixel.',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Allows you to track if the email was opened by including a single pixel image in the body of the content. When the pixel is loaded, Twilio SendGrid can log that the email was opened.',
                    ),
                  ),
                  subscription_tracking: v.pipe(
                    v.partial(
                      v.object({
                        enable: v.pipe(
                          v.boolean(),
                          v.description('Indicates if this setting is enabled.'),
                        ),
                        html: v.pipe(
                          v.string(),
                          v.description(
                            'HTML to be appended to the email with the subscription tracking link. You may control where the link is by using the tag <% %>',
                          ),
                        ),
                        substitution_tag: v.pipe(
                          v.string(),
                          v.description(
                            'A tag that will be replaced with the unsubscribe URL. for example: `[unsubscribe_url]`. If this parameter is used, it will override both the `text` and `html` parameters. The URL of the link will be placed at the substitution tag’s location with no additional formatting.',
                          ),
                        ),
                        text: v.pipe(
                          v.string(),
                          v.description(
                            'Text to be appended to the email with the subscription tracking link. You may control where the link is by using the tag <% %>',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Allows you to insert a subscription management link at the bottom of the text and HTML bodies of your email. If you would like to specify the location of the link within your email, you may use the `substitution_tag`.',
                    ),
                  ),
                }),
              ),
              v.description(
                'Settings to determine how you would like to track the metrics of how your recipients interact with your email.',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              asm: { group_id: 12345, groups_to_display: [12345] },
              attachments: [
                {
                  content:
                    'PCFET0NUWVBFIGh0bWw+CjxodG1sIGxhbmc9ImVuIj4KCiAgICA8aGVhZD4KICAgICAgICA8bWV0YSBjaGFyc2V0PSJVVEYtOCI+CiAgICAgICAgPG1ldGEgaHR0cC1lcXVpdj0iWC1VQS1Db21wYXRpYmxlIiBjb250ZW50PSJJRT1lZGdlIj4KICAgICAgICA8bWV0YSBuYW1lPSJ2aWV3cG9ydCIgY29udGVudD0id2lkdGg9ZGV2aWNlLXdpZHRoLCBpbml0aWFsLXNjYWxlPTEuMCI+CiAgICAgICAgPHRpdGxlPkRvY3VtZW50PC90aXRsZT4KICAgIDwvaGVhZD4KCiAgICA8Ym9keT4KCiAgICA8L2JvZHk+Cgo8L2h0bWw+Cg==',
                  disposition: 'attachment',
                  filename: 'index.html',
                  type: 'text/html',
                },
              ],
              batch_id: 'AsdFgHjklQweRTYuIopzXcVBNm0aSDfGHjklmZcVbNMqWert1znmOP2asDFjkl',
              categories: ['cake', 'pie', 'baking'],
              content: [
                {
                  type: 'text/html',
                  value:
                    '<p>Hello from Twilio SendGrid!</p><p>Sending with the email service trusted by developers and marketers for <strong>time-savings</strong>, <strong>scalability</strong>, and <strong>delivery expertise</strong>.</p><p>%open-track%</p>',
                },
              ],
              from: { email: 'orders@example.com', name: 'Example Order Confirmation' },
              ip_pool_name: 'transactional email',
              mail_settings: {
                bypass_list_management: { enable: false },
                footer: { enable: false },
                sandbox_mode: { enable: false },
              },
              personalizations: [
                {
                  bcc: [{ email: 'james_doe@example.com', name: 'Jim Doe' }],
                  cc: [{ email: 'jane_doe@example.com', name: 'Jane Doe' }],
                  to: [
                    { email: 'john_doe@example.com', name: 'John Doe' },
                    { email: 'julia_doe@example.com', name: 'Julia Doe' },
                  ],
                },
                {
                  bcc: [{ email: 'jordan_doe@example.com', name: 'Jordan Doe' }],
                  from: { email: 'sales@example.com', name: 'Example Sales Team' },
                  to: [{ email: 'janice_doe@example.com', name: 'Janice Doe' }],
                },
              ],
              reply_to: {
                email: 'customer_service@example.com',
                name: 'Example Customer Service Team',
              },
              send_at: 1617260400,
              subject: 'Your Example Order Confirmation',
              tracking_settings: {
                click_tracking: { enable: true, enable_text: false },
                open_tracking: { enable: true, substitution_tag: '%open-track%' },
                subscription_tracking: { enable: false },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
