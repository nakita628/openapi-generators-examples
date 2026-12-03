import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CcBccEmailObjectSchema,
  FromEmailObjectSchema,
  MailBatchIdSchema,
  ReplyToEmailObjectSchema,
  ToEmailArraySchema,
  TraitCancelScheduledSendsErrors400Response,
  TraitGlobalErrors401Response,
  TraitGlobalErrors403Response,
  TraitGlobalErrors404Response,
  TraitGlobalErrors500Response,
  TraitMailSendErrors400Response,
  TraitMailSendErrors413Response,
} from '../components'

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

export const mailHandler = new Hono()
  .post(
    '/mail/batch',
    describeRoute({
      description:
        '**This endpoint allows you to generate a new batch ID.**\n\nOnce a `batch_id` is created, you can associate it with a scheduled send using the `/mail/send` endpoint. Passing the `batch_id` as a field in the `/mail/send` request body will assign the ID to the send you are creating.\n\nOnce an ID is associated with a scheduled send, the send can be accessed and its send status can be modified using the `batch_id`.',
      operationId: 'POST_mail-batch',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: { batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi' } } },
              schema: resolver(toStandardSchemaV1(MailBatchIdSchema)),
            },
          },
          description: '',
        },
        '400': TraitCancelScheduledSendsErrors400Response,
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Create a batch ID',
      tags: ['Cancel Scheduled Sends'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mail/batch/:batch_id',
    describeRoute({
      description:
        '**This endpoint allows you to validate a batch ID.**\n\nWhen you pass a valid `batch_id` to this endpoint, it will return a `200` status code and the batch ID itself.\n\nIf you pass an invalid `batch_id` to the endpoint, you will receive a `400` level status code and an error message.\n\nA `batch_id` does not need to be assigned to a scheduled send to be considered valid. A successful response means only that the `batch_id` has been created, but it does not indicate that it has been associated with a send.',
      operationId: 'GET_mail-batch-batch_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi' } } },
              schema: resolver(toStandardSchemaV1(MailBatchIdSchema)),
            },
          },
          description: '',
        },
        '400': TraitCancelScheduledSendsErrors400Response,
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Validate batch ID',
      tags: ['Cancel Scheduled Sends'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ batch_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mail/send',
    describeRoute({
      description:
        'The Mail Send endpoint allows you to send email over SendGrid’s v3 Web API, the most recent version of our API. If you are looking for documentation about the v2 Mail Send endpoint, see our [v2 API Reference](https://sendgrid.com/docs/API_Reference/Web_API/mail.html).\n\n## Helper Libraries\n\nTwilio SendGrid provides libraries to help you quickly and easily integrate with the v3 Web API in 7 different languages:\n\n* [C#](https://github.com/sendgrid/sendgrid-csharp) \n* [Go](https://github.com/sendgrid/sendgrid-go)\n* [Java](https://github.com/sendgrid/sendgrid-java)\n* [Node JS](https://github.com/sendgrid/sendgrid-nodejs)\n* [PHP](https://github.com/sendgrid/sendgrid-php)\n* [Python](https://github.com/sendgrid/sendgrid-python)\n* [Ruby](https://github.com/sendgrid/sendgrid-ruby)\n\n## Dynamic Transactional Templates and Handlebars\n\nIn order to send a dynamic template, specify the template ID with the `template_id` parameter. \n\nTo specify handlebar substitutions, define your substitutions in the request JSON with this syntax:\n\n```\n"dynamic_template_data": {\n      "guest": "Jane Doe",\n      "partysize": "4",\n      "english": true,\n      "date": "April 1st, 2021"\n    }\n```\n\nFor more information about Dynamic Transactional Templates and Handlebars, see our documentation and reference pages.\n\n* [How to send an email with Dynamic Transactional Templates\n](https://sendgrid.com/docs/ui/sending-email/how-to-send-an-email-with-dynamic-transactional-templates/)\n* [Using Handlebars](https://sendgrid.com/docs/for-developers/sending-email/using-handlebars/) \n\n## Mail Body Compression\n\nMail body compression is available to some high volume accounts. Talk to your CSM if you are interested in this functionality. Mail body compression works by setting up a JSON payload as defined on this page, then compressing it with gzip (the gzip file can be no more than 30mb).\n\nTo use mail body compression:\n\n1. Add a `Content-Encoding` header, with a value of `gzip`.  \n   a. `Content-Encoding: gzip` \n2. Send the gzip as a data-binary.  \n   a. `--data-binary \'@data.json.gz\'\n`\n\n## Multiple Reply-To Emails\n\nUsing `reply_to_list` allows senders to include more than one recipient email address to receive reply and/or bounce messages from the recipient of the email.\n\n### Usage Considerations\n\n* `reply_to` is mutually exclusive with `reply_to_list`. If both are used, then the API call will be rejected. \n* The `reply_to_list` object, when used, must at least have an email parameter and may also contain a name parameter.\n* Each email address in the `reply_to_list` should be unique.\n* There is a limit of 1000 `reply_to_list` emails per mail/send request.\n* In SMTP calls, we will omit any invalid emails.\n\n### Possible 400 Error Messages\n\n* `reply_to` is mutually exclusive with `reply_to_list`.\n* The `reply_to_list` object, when used, must at least have an email parameter and may also contain a name parameter.\n* Each email address in the `reply_to_list` should be unique.\n* There is a limit of X `reply_to` emails per mail/send request.\n* The `reply_to_list` email does not contain a valid address.\n* The `reply_to_list` email exceeds the maximum total length of X characters.\n* The `reply_to_list` email parameter is required.',
      operationId: 'POST_mail-send',
      responses: {
        '202': { description: '' },
        '400': TraitMailSendErrors400Response,
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '413': TraitMailSendErrors413Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'v3 Mail Send',
      tags: ['Mail Send'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            asm: Type.Optional(
              Type.Object(
                {
                  group_id: Type.Integer({
                    description: 'The unsubscribe group to associate with this email.',
                  }),
                  groups_to_display: Type.Optional(
                    Type.Array(Type.Integer(), {
                      maxItems: 25,
                      description:
                        'An array containing the unsubscribe groups that you would like to be displayed on the unsubscribe preferences page.',
                    }),
                  ),
                },
                { description: 'An object allowing you to specify how to handle unsubscribes.' },
              ),
            ),
            attachments: Type.Optional(
              Type.Array(
                Type.Object({
                  content: Type.String({
                    minLength: 1,
                    description: 'The Base64 encoded content of the attachment.',
                  }),
                  content_id: Type.Optional(
                    Type.String({
                      description:
                        "The attachment's content ID. This is used when the disposition is set to `“inline”` and the attachment is an image, allowing the file to be displayed within the body of your email.",
                    }),
                  ),
                  disposition: Type.Optional(
                    Type.Union([Type.Literal('inline'), Type.Literal('attachment')], {
                      description:
                        "The attachment's content-disposition, specifying how you would like the attachment to be displayed. For example, `“inline”` results in the attached file are displayed automatically within the message while `“attachment”` results in the attached file require some action to be taken before it is displayed, such as opening or downloading the file.",
                      default: 'attachment',
                    }),
                  ),
                  filename: Type.String({ description: "The attachment's filename." }),
                  type: Type.Optional(
                    Type.String({
                      minLength: 1,
                      description:
                        'The MIME type of the content you are attaching (e.g., `“text/plain”` or `“text/html”`).',
                    }),
                  ),
                }),
                {
                  description:
                    'An array of objects where you can specify any attachments you want to include.',
                },
              ),
            ),
            batch_id: Type.Optional(
              Type.String({
                description:
                  'An ID representing a batch of emails to be sent at the same time. Including a `batch_id` in your request allows you include this email in that batch. It also enables you to cancel or pause the delivery of that batch. For more information, see the [Cancel Scheduled Sends API](https://sendgrid.com/docs/api-reference/).',
              }),
            ),
            categories: Type.Optional(
              Type.Array(Type.String({ maxLength: 255 }), {
                maxItems: 10,
                uniqueItems: true,
                description:
                  'An array of category names for this message. Each category name may not exceed 255 characters. ',
              }),
            ),
            content: Type.Array(
              Type.Object({
                type: Type.String({
                  minLength: 1,
                  description:
                    'The MIME type of the content you are including in your email (e.g., `“text/plain”` or `“text/html”`).',
                }),
                value: Type.String({
                  minLength: 1,
                  description:
                    'The actual content of the specified MIME type that you are including in your email.',
                }),
              }),
              {
                description:
                  'An array where you can specify the content of your email. You can include multiple [MIME types](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types) of content, but you must specify at least one MIME type. To include more than one MIME type, add another object to the array containing the `type` and `value` parameters.',
              },
            ),
            custom_args: Type.Optional(
              Type.String({
                description:
                  'Values that are specific to the entire send that will be carried along with the email and its activity data.  Key/value pairs must be strings. Substitutions will not be made on custom arguments, so any string that is entered into this parameter will be assumed to be the custom argument that you would like to be used. This parameter is overridden by `custom_args` set at the personalizations level. Total `custom_args` size may not exceed 10,000 bytes.',
              }),
            ),
            from: FromEmailObjectSchema,
            headers: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'An object containing key/value pairs of header names and the value to substitute for them. The key/value pairs must be strings. You must ensure these are properly encoded if they contain unicode characters. These headers cannot be one of the reserved headers.',
                },
              ),
            ),
            ip_pool_name: Type.Optional(
              Type.String({
                minLength: 2,
                maxLength: 64,
                description: 'The IP Pool that you would like to send this email from.',
              }),
            ),
            mail_settings: Type.Optional(
              Type.Object(
                {
                  bypass_bounce_management: Type.Optional(
                    Type.Object(
                      {
                        enable: Type.Optional(
                          Type.Boolean({ description: 'Indicates if this setting is enabled.' }),
                        ),
                      },
                      {
                        description:
                          'Allows you to bypass the bounce list to ensure that the email is delivered to recipients. Spam report and unsubscribe lists will still be checked; addresses on these other lists will not receive the message. This filter cannot be combined with the `bypass_list_management` filter. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
                      },
                    ),
                  ),
                  bypass_list_management: Type.Optional(
                    Type.Object(
                      {
                        enable: Type.Optional(
                          Type.Boolean({ description: 'Indicates if this setting is enabled.' }),
                        ),
                      },
                      {
                        description:
                          'Allows you to bypass all unsubscribe groups and suppressions to ensure that the email is delivered to every single recipient. This should only be used in emergencies when it is absolutely necessary that every recipient receives your email. This filter cannot be combined with any other bypass filters. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
                      },
                    ),
                  ),
                  bypass_spam_management: Type.Optional(
                    Type.Object(
                      {
                        enable: Type.Optional(
                          Type.Boolean({ description: 'Indicates if this setting is enabled.' }),
                        ),
                      },
                      {
                        description:
                          'Allows you to bypass the spam report list to ensure that the email is delivered to recipients. Bounce and unsubscribe lists will still be checked; addresses on these other lists will not receive the message. This filter cannot be combined with the `bypass_list_management` filter. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
                      },
                    ),
                  ),
                  bypass_unsubscribe_management: Type.Optional(
                    Type.Object(
                      {
                        enable: Type.Optional(
                          Type.Boolean({ description: 'Indicates if this setting is enabled.' }),
                        ),
                      },
                      {
                        description:
                          'Allows you to bypass the global unsubscribe list to ensure that the email is delivered to recipients. Bounce and spam report lists will still be checked; addresses on these other lists will not receive the message. This filter applies only to global unsubscribes and will not bypass group unsubscribes. This filter cannot be combined with the `bypass_list_management` filter. See our [documentation](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
                      },
                    ),
                  ),
                  footer: Type.Optional(
                    Type.Object(
                      {
                        enable: Type.Optional(
                          Type.Boolean({ description: 'Indicates if this setting is enabled.' }),
                        ),
                        html: Type.Optional(
                          Type.String({ description: 'The HTML content of your footer.' }),
                        ),
                        text: Type.Optional(
                          Type.String({ description: 'The plain text content of your footer.' }),
                        ),
                      },
                      {
                        description:
                          'The default footer that you would like included on every email.',
                      },
                    ),
                  ),
                  sandbox_mode: Type.Optional(
                    Type.Object(
                      {
                        enable: Type.Optional(
                          Type.Boolean({ description: 'Indicates if this setting is enabled.' }),
                        ),
                      },
                      {
                        description:
                          'Sandbox Mode allows you to send a test email to ensure that your request body is valid and formatted correctly.',
                      },
                    ),
                  ),
                },
                {
                  description:
                    'A collection of different mail settings that you can use to specify how you would like this email to be handled.',
                },
              ),
            ),
            personalizations: Type.Array(
              Type.Object({
                bcc: Type.Optional(
                  Type.Array(CcBccEmailObjectSchema, {
                    maxItems: 1000,
                    description:
                      "An array of recipients who will receive a blind carbon copy of your email. Each object in this array must contain the recipient's email address. Each object in the array may optionally contain the recipient's name.",
                  }),
                ),
                cc: Type.Optional(
                  Type.Array(CcBccEmailObjectSchema, {
                    maxItems: 1000,
                    description:
                      "An array of recipients who will receive a copy of your email. Each object in this array must contain the recipient's email address. Each object in the array may optionally contain the recipient's name.",
                  }),
                ),
                custom_args: Type.Optional(
                  Type.Object(
                    {},
                    {
                      maxProperties: 10000,
                      description:
                        'Values that are specific to this personalization that will be carried along with the email and its activity data. Substitutions will not be made on custom arguments, so any string that is entered into this parameter will be assumed to be the custom argument that you would like to be used. This field may not exceed 10,000 bytes.',
                    },
                  ),
                ),
                dynamic_template_data: Type.Optional(
                  Type.Object(
                    {},
                    {
                      description:
                        'Dynamic template data is available using Handlebars syntax in Dynamic Transactional Templates. This field should be used in combination with a Dynamic Transactional Template, which can be identified by a `template_id` starting with `d-`. This field is a collection of key/value pairs following the pattern "variable_name":"value to insert".',
                    },
                  ),
                ),
                from: Type.Optional(FromEmailObjectSchema),
                headers: Type.Optional(
                  Type.Object(
                    {},
                    {
                      description:
                        'A collection of JSON key/value pairs allowing you to specify handling instructions for your email. You may not overwrite the following headers: `x-sg-id`, `x-sg-eid`, `received`, `dkim-signature`, `Content-Type`, `Content-Transfer-Encoding`, `To`, `From`, `Subject`, `Reply-To`, `CC`, `BCC`',
                    },
                  ),
                ),
                send_at: Type.Optional(
                  Type.Integer({
                    description:
                      'A unix timestamp allowing you to specify when your email should be delivered. Scheduling delivery more than 72 hours in advance is forbidden.',
                  }),
                ),
                subject: Type.Optional(
                  Type.String({
                    minLength: 1,
                    description:
                      'The subject of your email. See character length requirements according to [RFC 2822](http://stackoverflow.com/questions/1592291/what-is-the-email-subject-length-limit#answer-1592310).',
                  }),
                ),
                substitutions: Type.Optional(
                  Type.Object(
                    {},
                    {
                      maxProperties: 10000,
                      description:
                        'Substitutions allow you to insert data without using Dynamic Transactional Templates. This field should **not** be used in combination with a Dynamic Transactional Template, which can be identified by a `template_id` starting with `d-`. This field is a collection of key/value pairs following the pattern "substitution_tag":"value to substitute". The key/value pairs must be strings. These substitutions will apply to the text and html content of the body of your email, in addition to the `subject` and `reply-to` parameters. The total collective size of your substitutions may not exceed 10,000 bytes per personalization object.',
                    },
                  ),
                ),
                to: ToEmailArraySchema,
              }),
              {
                maxItems: 1000,
                description:
                  'An array of messages and their metadata. Each object within personalizations can be thought of as an envelope - it defines who should receive an individual message and how that message should be handled. See our [Personalizations documentation](https://sendgrid.com/docs/for-developers/sending-email/personalizations/) for examples.',
              },
            ),
            reply_to: Type.Optional(ReplyToEmailObjectSchema),
            reply_to_list: Type.Optional(
              Type.Array(
                Type.Object({
                  email: Type.String({
                    format: 'email',
                    description: 'The email address where any replies or bounces will be returned.',
                  }),
                  name: Type.Optional(
                    Type.String({
                      description:
                        'A name or title associated with the `reply_to_list` email address.',
                    }),
                  ),
                }),
                {
                  maxItems: 1000,
                  uniqueItems: true,
                  description:
                    "An array of recipients who will receive replies and/or bounces. Each object in this array must contain the recipient's email address. Each object in the array may optionally contain the recipient's name. You can either choose to use “reply_to” field or “reply_to_list” but not both.",
                },
              ),
            ),
            send_at: Type.Optional(
              Type.Integer({
                description:
                  "A unix timestamp allowing you to specify when you want your email to be delivered. This may be overridden by the `send_at` parameter set at the personalizations level. Delivery cannot be scheduled more than 72 hours in advance. If you have the flexibility, it's better to schedule mail for off-peak times. Most emails are scheduled and sent at the top of the hour or half hour. Scheduling email to avoid peak times — for example, scheduling at 10:53 — can result in lower deferral rates due to the reduced traffic during off-peak times.",
              }),
            ),
            subject: Type.String({
              minLength: 1,
              description:
                "The global or 'message level' subject of your email. This may be overridden by subject lines set in personalizations.",
            }),
            template_id: Type.Optional(
              Type.String({
                description:
                  'An email template ID. A template that contains a subject and content — either text or html — will override any subject and content values specified at the personalizations or message level.',
              }),
            ),
            tracking_settings: Type.Optional(
              Type.Object(
                {
                  click_tracking: Type.Optional(
                    Type.Object(
                      {
                        enable: Type.Optional(
                          Type.Boolean({ description: 'Indicates if this setting is enabled.' }),
                        ),
                        enable_text: Type.Optional(
                          Type.Boolean({
                            description:
                              'Indicates if this setting should be included in the `text/plain` portion of your email.',
                          }),
                        ),
                      },
                      {
                        description:
                          'Allows you to track if a recipient clicked a link in your email.',
                      },
                    ),
                  ),
                  ganalytics: Type.Optional(
                    Type.Object(
                      {
                        enable: Type.Optional(
                          Type.Boolean({ description: 'Indicates if this setting is enabled.' }),
                        ),
                        utm_campaign: Type.Optional(
                          Type.String({ description: 'The name of the campaign.' }),
                        ),
                        utm_content: Type.Optional(
                          Type.String({
                            description: 'Used to differentiate your campaign from advertisements.',
                          }),
                        ),
                        utm_medium: Type.Optional(
                          Type.String({
                            description: 'Name of the marketing medium. (e.g. Email)',
                          }),
                        ),
                        utm_source: Type.Optional(
                          Type.String({
                            description:
                              'Name of the referrer source. (e.g. Google, SomeDomain.com, or Marketing Email)',
                          }),
                        ),
                        utm_term: Type.Optional(
                          Type.String({ description: 'Used to identify any paid keywords.' }),
                        ),
                      },
                      {
                        description: 'Allows you to enable tracking provided by Google Analytics.',
                      },
                    ),
                  ),
                  open_tracking: Type.Optional(
                    Type.Object(
                      {
                        enable: Type.Optional(
                          Type.Boolean({ description: 'Indicates if this setting is enabled.' }),
                        ),
                        substitution_tag: Type.Optional(
                          Type.String({
                            description:
                              'Allows you to specify a substitution tag that you can insert in the body of your email at a location that you desire. This tag will be replaced by the open tracking pixel.',
                          }),
                        ),
                      },
                      {
                        description:
                          'Allows you to track if the email was opened by including a single pixel image in the body of the content. When the pixel is loaded, Twilio SendGrid can log that the email was opened.',
                      },
                    ),
                  ),
                  subscription_tracking: Type.Optional(
                    Type.Object(
                      {
                        enable: Type.Optional(
                          Type.Boolean({ description: 'Indicates if this setting is enabled.' }),
                        ),
                        html: Type.Optional(
                          Type.String({
                            description:
                              'HTML to be appended to the email with the subscription tracking link. You may control where the link is by using the tag <% %>',
                          }),
                        ),
                        substitution_tag: Type.Optional(
                          Type.String({
                            description:
                              'A tag that will be replaced with the unsubscribe URL. for example: `[unsubscribe_url]`. If this parameter is used, it will override both the `text` and `html` parameters. The URL of the link will be placed at the substitution tag’s location with no additional formatting.',
                          }),
                        ),
                        text: Type.Optional(
                          Type.String({
                            description:
                              'Text to be appended to the email with the subscription tracking link. You may control where the link is by using the tag <% %>',
                          }),
                        ),
                      },
                      {
                        description:
                          'Allows you to insert a subscription management link at the bottom of the text and HTML bodies of your email. If you would like to specify the location of the link within your email, you may use the `substitution_tag`.',
                      },
                    ),
                  ),
                },
                {
                  description:
                    'Settings to determine how you would like to track the metrics of how your recipients interact with your email.',
                },
              ),
            ),
          },
          {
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
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
