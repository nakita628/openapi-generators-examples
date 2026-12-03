import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const MailFromSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      description:
        'The email address from which messages are sent. This address should be a verified sender in your Twilio SendGrid account. Email addresses specified in `personalizations` will override addresses set at the message level outside of the `personalizations` object.',
    }),
    name: Type.Optional(
      Type.String({
        description:
          'A name or title associated with the email address such as "Support" or "Alex".',
      }),
    ),
  },
  { ref: 'MailFrom' },
)

export type MailFrom = Static<typeof MailFromSchema>

export const MailToSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      description:
        'An email address to which a message is sent. Email addresses specified in `personalizations` will override addresses set at the message level outside of the `personalizations` object.',
    }),
    name: Type.Optional(
      Type.String({
        description: 'A name or title associated with the email address such as "Alex".',
      }),
    ),
  },
  { ref: 'MailTo' },
)

export type MailTo = Static<typeof MailToSchema>

export const MailBatchResponseSchema = Type.Object(
  { batch_id: Type.Optional(Type.String({ description: 'A mail batch ID.' })) },
  { ref: 'MailBatchResponse', examples: [{ batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi' }] },
)

export type MailBatchResponse = Static<typeof MailBatchResponseSchema>

export const ErrorResponseSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          message: Type.Optional(Type.String({ description: 'An error message.' })),
          field: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'When applicable, this property value will be the field that generated the error.',
              }),
              Type.Null(),
            ]),
          ),
          help: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'When applicable, this property value will be helper text or a link to documentation to help you troubleshoot the error.',
              },
            ),
          ),
        }),
      ),
    ),
    id: Type.Optional(
      Type.String({ description: 'When applicable, this property value will be an error ID.' }),
    ),
  },
  {
    ref: 'ErrorResponse',
    examples: [{ errors: [{ field: 'field_name', message: 'error message' }] }],
  },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const ContentEncodingSchema = Type.Literal('gzip', { ref: 'ContentEncoding' })

export type ContentEncoding = Static<typeof ContentEncodingSchema>

export const DispositionSchema = Type.Union([Type.Literal('inline'), Type.Literal('attachment')], {
  ref: 'Disposition',
})

export type Disposition = Static<typeof DispositionSchema>

export const OnBehalfOfParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BatchIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MailBodyCompressionParamsSchema = resolver(toStandardSchemaV1(ContentEncodingSchema))

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'Twilio SendGrid requires you to authenticate with its APIs using an API key. The API key must be sent as a bearer token in the Authorization header.',
}

export const PostMailSendRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            personalizations: Type.Array(
              Type.Object({
                from: Type.Optional(MailFromSchema),
                to: Type.Array(MailToSchema, {
                  description:
                    "An array of recipients to whom the email will be sent. Each object in this array must contain a recipient's email address. Each object in the array may optionally contain a recipient's name.",
                }),
                cc: Type.Optional(
                  Type.Array(MailToSchema, {
                    maxItems: 1000,
                    description:
                      "An array of recipients to whom a copy of the email will be sent. Each object in this array must contain a recipient's email address. Each object in the array may optionally contain a recipient's name.",
                  }),
                ),
                bcc: Type.Optional(
                  Type.Array(MailToSchema, {
                    maxItems: 1000,
                    description:
                      "An array of recipients to whom a blind carbon copy of your email will be sent. Each object in this array must contain a recipient's email address. Each object in the array may optionally contain a recipient's name.",
                  }),
                ),
                subject: Type.Optional(
                  Type.String({
                    minLength: 1,
                    description:
                      'The subject of your email. See line length limits specified in [RFC 2822](https://www.rfc-editor.org/rfc/rfc2822#section-2.1.1) for guidance on subject line character limits.',
                  }),
                ),
                headers: Type.Optional(
                  Type.Object(
                    {},
                    {
                      description:
                        'A collection of JSON property name and property value pairs allowing you to specify handling instructions for your email. You may not override the following headers: `x-sg-id`, `x-sg-eid`, `received`, `dkim-signature`, `Content-Type`, `Content-Transfer-Encoding`, `To`, `From`, `Subject`, `Reply-To`, `CC`, `BCC`.',
                    },
                  ),
                ),
                substitutions: Type.Optional(
                  Type.Record(Type.String(), Type.String(), {
                    maxProperties: 10000,
                    description:
                      'A collection property names that will be substituted by their corresponding property values in the `subject`, `reply-to` and `content` portions of your message. Name and value pairs follow the pattern `"substitution_tag":"value to substitute"`. The total collective size of your substitutions may not exceed 100,000 bytes per personalization object. Substitutions allow you to insert data without using SendGrid\'s Dynamic Templates. This property should not be used in combination with a Dynamic Template, which can be identified by a `template_id` starting with `d-`. See [**Substitution Tags**](https://docs.sendgrid.com/for-developers/sending-email/substitution-tags) for more information.',
                  }),
                ),
                dynamic_template_data: Type.Optional(
                  Type.Object(
                    {},
                    {
                      description:
                        'A collection property names that will be substituted by their corresponding property values in the `subject`, `reply-to` and `content` portions of a SendGrid Dynamic Template. Dynamic template data is available in a template using [Handlebars](https://docs.sendgrid.com/for-developers/sending-email/using-handlebars) syntax. This property should be used in combination with a Dynamic Template, which can be identified by a `template_id` starting with `d-`. See [**How to Send an Email with Dynamic Templates**](https://docs.sendgrid.com/ui/sending-email/how-to-send-an-email-with-dynamic-templates) for more information.',
                    },
                  ),
                ),
                custom_args: Type.Optional(
                  Type.Object(
                    {},
                    {
                      maxProperties: 10000,
                      description:
                        'Values that are specific to this personalization that will be carried along with the email and its activity data. Substitutions will not be made on custom arguments, so any string that is assigned to this property will be assumed to be the custom argument that you would like to be used. This field may not exceed 10,000 bytes.',
                    },
                  ),
                ),
                send_at: Type.Optional(
                  Type.Integer({
                    description:
                      'A [unix timestamp](https://en.wikipedia.org/wiki/Unix_time) allowing you to specify when your email should be sent. A send cannot be scheduled more than 72 hours in advance.',
                  }),
                ),
              }),
              {
                maxItems: 1000,
                description:
                  'An array of messages and their metadata. Each object within the `personalizations` array can be thought of as a mail envelope—it defines who should receive an individual message and how that message should be handled. See [**Personalizations**](https://sendgrid.com/docs/for-developers/sending-email/personalizations/) for more information.',
              },
            ),
            from: MailFromSchema,
            reply_to: Type.Optional(MailToSchema),
            reply_to_list: Type.Optional(
              Type.Array(MailToSchema, {
                maxItems: 1000,
                uniqueItems: true,
                description:
                  "An array of recipients to whom replies will be sent. Each object in this array must contain a recipient's email address. Each object in the array may optionally contain a recipient's name. You can use either the `reply_to` property or `reply_to_list` property but not both.",
              }),
            ),
            subject: Type.Optional(
              Type.String({
                minLength: 1,
                description:
                  'The global or _message level_ subject of your email. Subject lines set in personalizations objects will override this global subject line. See line length limits specified in [RFC 2822](https://www.rfc-editor.org/rfc/rfc2822#section-2.1.1) for guidance on subject line character limits.',
              }),
            ),
            content: Type.Optional(
              Type.Array(
                Type.Object({
                  type: Type.String({
                    minLength: 1,
                    description:
                      'The MIME type of the content assigned in the `value` property of this object (e.g., `text/plain` or `text/html`).',
                  }),
                  value: Type.String({
                    minLength: 1,
                    description:
                      'The content of your message in the specified MIME type assigned in the `type` property of this object.',
                  }),
                }),
                {
                  description:
                    "An array of objects, each containing a message body's content and [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types). You must specify at least one MIME type and may include multiple. To include more than one MIME type, add an object for each type to the array.",
                },
              ),
            ),
            attachments: Type.Optional(
              Type.Array(
                Type.Object({
                  content: Type.String({
                    minLength: 1,
                    description: 'The Base64 encoded content of the attachment.',
                  }),
                  type: Type.Optional(
                    Type.String({
                      minLength: 1,
                      description:
                        'The MIME type of the content you are attaching (e.g., `image/jpeg` or `application/pdf`).',
                    }),
                  ),
                  filename: Type.String({
                    description: "The attachment's filename, including the file extension.",
                  }),
                  disposition: Type.Optional(
                    Type.Intersect([DispositionSchema], { default: 'attachment' }),
                  ),
                  content_id: Type.Optional(
                    Type.String({
                      description:
                        "The attachment's content ID. The `content_id` is used when the `disposition` is set to `inline` and the attachment is an image, allowing the file to be displayed within the body of the email.",
                    }),
                  ),
                }),
                {
                  description:
                    'An array of objects where you can define any attachments to be included with the message. Each object contains a `content` property, which must be a Base64 encoded string of the attachment itself, and `type`, `filename`, `disposition`, and `content_id` properties that tell SendGrid how to handle the attachment.',
                },
              ),
            ),
            template_id: Type.Optional(
              Type.String({
                description:
                  'An email template ID. A template that contains a subject and content—either text or html—will override any subject and content values specified at the `personalizations` or message level. If a template ID begins with `d-`, it is a dynamic template and will work with the `dynamic_template_data` property. If the template ID does not begin with `d-`, it is a standard SendGrid template and will work with the `substitutions` property. See [**How to Send an Email with Dynamic Templates**](https://docs.sendgrid.com/ui/sending-email/how-to-send-an-email-with-dynamic-templates) for more information about working with templates.',
              }),
            ),
            headers: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'A collection of JSON property name and property value pairs allowing you to specify handling instructions for your email. You may not override the following headers: `x-sg-id`, `x-sg-eid`, `received`, `dkim-signature`, `Content-Type`, `Content-Transfer-Encoding`, `To`, `From`, `Subject`, `Reply-To`, `CC`, `BCC`.',
                },
              ),
            ),
            categories: Type.Optional(
              Type.Array(Type.String({ maxLength: 255 }), {
                maxItems: 10,
                uniqueItems: true,
                description:
                  'An array of category names assigned to this message. Categories allow you to group messages by categories you define. Categories should be used sparingly to create general groups that are relevant to you. Categories are not meant to be used to track individual mail sends. For more granular categorization and tracking, use the `custom_args` property. A category name cannot exceed 255 characters. See [**Working with Categories**](https://docs.sendgrid.com/for-developers/sending-email/categories) for more information.',
              }),
            ),
            custom_args: Type.Optional(
              Type.String({
                description:
                  'Values that are specific to the entire send that will be carried along with the email and its activity data. Substitutions will not be made on custom arguments, so any string that is assigned to this property will be assumed to be the custom argument that you would like to be used. This parameter is overridden by `custom_args` set at the personalizations level. Total `custom_args` size may not exceed 10,000 bytes.',
              }),
            ),
            send_at: Type.Optional(
              Type.Integer({
                description:
                  'A [unix timestamp](https://en.wikipedia.org/wiki/Unix_time) allowing you to specify when your email should be sent. A send cannot be scheduled more than 72 hours in advance. This property may be overridden by the `send_at` property set at the personalizations level.',
              }),
            ),
            batch_id: Type.Optional(
              Type.String({
                description:
                  'An ID representing a batch of emails to be sent at the same time. Including a `batch_id` in your request allows you to include this email in that batch. It also enables you to cancel or pause the delivery of that batch. See the [Scheduled Sends API](https://sendgrid.com/docs/api-reference/) for more information about scheduling your email.',
              }),
            ),
            asm: Type.Optional(
              Type.Object(
                {
                  group_id: Type.Integer({
                    description:
                      'The unsubscribe group to associate with this email. See the [Suppressions API](https://docs.sendgrid.com/api-reference/suppressions/) to manage unsubscribe group IDs.',
                  }),
                  groups_to_display: Type.Optional(
                    Type.Array(Type.Integer(), {
                      maxItems: 25,
                      description:
                        "An array containing the unsubscribe groups that you would like to be displayed to a recipient on the unsubscribe preferences page. This page is displayed in the recipient's browser when they click the unsubscribe link in your message.",
                    }),
                  ),
                },
                {
                  description:
                    'An object allowing you to specify how to handle unsubscribes. With SendGrid, an unsubscribe is the action an email recipient takes when they opt-out of receiving your messages. A suppression is the action you take as a sender to filter or suppress an unsubscribed address from your email send. From the perspective of the recipient, your suppression is the result of their unsubscribe. See [**Suppression Groups**](https://www.twilio.com/docs/sendgrid/api-reference/suppressions-unsubscribe-groups/create-a-new-suppression-group) for more information.',
                },
              ),
            ),
            ip_pool_name: Type.Optional(
              Type.String({
                minLength: 2,
                maxLength: 64,
                description:
                  'The IP Pool that you would like to send this email from. IP Pools allow you to group your dedicated Twilio SendGrid IP addresses in order to have more control over your deliverability. See [**IP Pools**](https://docs.sendgrid.com/ui/account-and-settings/ip-pools) for more information.',
              }),
            ),
            mail_settings: Type.Optional(
              Type.Object(
                {
                  bypass_list_management: Type.Optional(
                    Type.Object(
                      {
                        enable: Type.Optional(
                          Type.Boolean({ description: 'Indicates if this setting is enabled.' }),
                        ),
                      },
                      {
                        description:
                          'Allows you to bypass all unsubscribe groups and suppressions to ensure that the email is delivered to every single recipient. This should only be used in emergencies when it is absolutely necessary that every recipient receives your email. This filter cannot be combined with any other bypass filters. See the [the "Bypass suppressions" section of our **Suppressions Overview**](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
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
                          'Allows you to bypass the spam report list to ensure that the email is delivered to recipients. Bounce and unsubscribe lists will still be checked; addresses on these other lists will not receive the message. This filter cannot be combined with the `bypass_list_management` filter. See the [the "Bypass suppressions" section of our **Suppressions Overview**](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
                      },
                    ),
                  ),
                  bypass_bounce_management: Type.Optional(
                    Type.Object(
                      {
                        enable: Type.Optional(
                          Type.Boolean({ description: 'Indicates if this setting is enabled.' }),
                        ),
                      },
                      {
                        description:
                          'Allows you to bypass the bounce list to ensure that the email is delivered to recipients. Spam report and unsubscribe lists will still be checked; addresses on these other lists will not receive the message. This filter cannot be combined with the `bypass_list_management` filter. See the [the "Bypass suppressions" section of our **Suppressions Overview**](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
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
                          'Allows you to bypass the global unsubscribe list to ensure that the email is delivered to recipients. Bounce and spam report lists will still be checked; addresses on these other lists will not receive the message. This filter applies only to global unsubscribes and will not bypass group unsubscribes. This filter cannot be combined with the `bypass_list_management` filter. See the [the "Bypass suppressions" section of our **Suppressions Overview**](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) for more about bypass filters.',
                      },
                    ),
                  ),
                  footer: Type.Optional(
                    Type.Object(
                      {
                        enable: Type.Optional(
                          Type.Boolean({ description: 'Indicates if this setting is enabled.' }),
                        ),
                        text: Type.Optional(
                          Type.String({ description: 'The plain text content of your footer.' }),
                        ),
                        html: Type.Optional(
                          Type.String({ description: 'The HTML content of your footer.' }),
                        ),
                      },
                      {
                        description:
                          'Inserts a custom footer at the bottom of the text and HTML bodies of your messages. Use the `html` and `text` properties to include the content of the footers to be inserted.',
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
                    'A collection of different mail settings that you can use to specify how you would like this email to be handled. Mail settings provide extra functionality to your mail send. See [**Mail Settings**](https://docs.sendgrid.com/ui/account-and-settings/mail) for more information.',
                },
              ),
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
                          'Allows you to track if the email was opened by including a single transparent pixel image in the body of the message content. When the message is opened, a request for the pixel is sent. That request indicates to Twilio SendGrid that the message was opened.',
                      },
                    ),
                  ),
                  subscription_tracking: Type.Optional(
                    Type.Object(
                      {
                        enable: Type.Optional(
                          Type.Boolean({ description: 'Indicates if this setting is enabled.' }),
                        ),
                        text: Type.Optional(
                          Type.String({
                            description:
                              'Text to be appended to the email with the subscription tracking link.',
                          }),
                        ),
                        html: Type.Optional(
                          Type.String({
                            description:
                              'HTML to be appended to the email with the subscription tracking link.',
                          }),
                        ),
                        substitution_tag: Type.Optional(
                          Type.String({
                            description:
                              "A tag that will be replaced with the unsubscribe URL. If this property is used, it will override both the `text` and `html` properties. The URL of the link will be placed at the substitution tag's location in the message body with no additional formatting.",
                          }),
                        ),
                      },
                      {
                        description:
                          'Allows you to insert a subscription management link at the bottom of the text and HTML bodies of your email. If you would like to specify the location of the link within your email, you may use the `substitution_tag` property.',
                      },
                    ),
                  ),
                  ganalytics: Type.Optional(
                    Type.Object(
                      {
                        enable: Type.Optional(
                          Type.Boolean({ description: 'Indicates if this setting is enabled.' }),
                        ),
                        utm_source: Type.Optional(
                          Type.String({
                            description:
                              'Name of the referrer source. (e.g., Google, SomeDomain.com, or Marketing Email)',
                          }),
                        ),
                        utm_medium: Type.Optional(
                          Type.String({
                            description: 'Name of the marketing medium. (e.g., Email)',
                          }),
                        ),
                        utm_term: Type.Optional(
                          Type.String({ description: 'Used to identify any paid keywords.' }),
                        ),
                        utm_content: Type.Optional(
                          Type.String({
                            description: 'Used to differentiate your campaign from advertisements.',
                          }),
                        ),
                        utm_campaign: Type.Optional(
                          Type.String({ description: 'The name of the campaign.' }),
                        ),
                      },
                      {
                        description:
                          'Allows you to enable tracking provided by Google Analytics. See [**Google Analytics and SendGrid Statistics**](https://docs.sendgrid.com/ui/analytics-and-reporting/google-analytics) for more information about this property.',
                      },
                    ),
                  ),
                },
                {
                  description:
                    'Settings to determine how you would like to track the metrics of how your recipients interact with your email. See [**Tracking Settings**](https://docs.sendgrid.com/ui/account-and-settings/tracking) for more information.',
                },
              ),
            ),
          }),
        ),
      ),
      examples: {
        MailSendDynamicTemplate: {
          description: 'A Mail Send request that uses a SendGrid Dynamic Template.',
          value: {
            personalizations: [
              {
                to: [
                  { email: 'alex@example.com', name: 'Alex' },
                  { email: 'bola@example.com', name: 'Bola' },
                ],
                dynamic_template_data: {
                  subject: 'Hello, Alex',
                  customer_name: 'Alex',
                  confirmation_number: '123abc456def789hij0',
                },
              },
            ],
            from: { email: 'orders@example.com', name: 'Example Order Confirmation' },
            reply_to: {
              email: 'customer_service@example.com',
              name: 'Example Customer Service Team',
            },
            attachments: [
              {
                content:
                  'PCFET0NUWVBFIGh0bWw+CjxodG1sIGxhbmc9ImVuIj4KCiAgICA8aGVhZD4KICAgICAgICA8bWV0YSBjaGFyc2V0PSJVVEYtOCI+CiAgICAgICAgPG1ldGEgaHR0cC1lcXVpdj0iWC1VQS1Db21wYXRpYmxlIiBjb250ZW50PSJJRT1lZGdlIj4KICAgICAgICA8bWV0YSBuYW1lPSJ2aWV3cG9ydCIgY29udGVudD0id2lkdGg9ZGV2aWNlLXdpZHRoLCBpbml0aWFsLXNjYWxlPTEuMCI+CiAgICAgICAgPHRpdGxlPkRvY3VtZW50PC90aXRsZT4KICAgIDwvaGVhZD4KCiAgICA8Ym9keT4KCiAgICA8L2JvZHk+Cgo8L2h0bWw+Cg==',
                filename: 'index.html',
                type: 'text/html',
                disposition: 'attachment',
              },
            ],
            template_id: 'd-123abc456def789hij0klm123nop456qrs789tuv0xyz',
            categories: ['cake', 'pie', 'baking'],
            send_at: 1617260400,
            batch_id: 'AsdFgHjklQweRTYuIopzXcVBNm0aSDfGHjklmZcVbNMqWert1znmOP2asDFjkl',
            asm: { group_id: 12345, groups_to_display: [12345] },
            ip_pool_name: 'transactional email',
            mail_settings: {
              bypass_list_management: { enable: false },
              footer: { enable: false },
              sandbox_mode: { enable: false },
            },
            tracking_settings: {
              click_tracking: { enable: true, enable_text: false },
              open_tracking: { enable: true, substitution_tag: '%open-track%' },
              subscription_tracking: { enable: false },
            },
          },
        },
        MailSendNoTemplate: {
          description: 'A Mail Send request with directly included content and no template.',
          value: {
            personalizations: [
              {
                to: [
                  { email: 'alex@example.com', name: 'Alex' },
                  { email: 'bola@example.com', name: 'Bola' },
                ],
                cc: [{ email: 'charlie@example.com', name: 'Charlie' }],
                bcc: [{ email: 'dana@example.com', name: 'Dana' }],
              },
              {
                from: { email: 'sales@example.com', name: 'Example Sales Team' },
                to: [{ email: 'ira@example.com', name: 'Ira' }],
                bcc: [{ email: 'lee@example.com', name: 'Lee' }],
              },
            ],
            from: { email: 'orders@example.com', name: 'Example Order Confirmation' },
            reply_to: {
              email: 'customer_service@example.com',
              name: 'Example Customer Service Team',
            },
            subject: 'Your Example Order Confirmation',
            content: [
              {
                type: 'text/html',
                value:
                  '<p>Hello from Twilio SendGrid!</p><p>Sending with the email service trusted by developers and marketers for <strong>time-savings</strong>, <strong>scalability</strong>, and <strong>delivery expertise</strong>.</p><p>%open-track%</p>',
              },
            ],
            attachments: [
              {
                content:
                  'PCFET0NUWVBFIGh0bWw+CjxodG1sIGxhbmc9ImVuIj4KCiAgICA8aGVhZD4KICAgICAgICA8bWV0YSBjaGFyc2V0PSJVVEYtOCI+CiAgICAgICAgPG1ldGEgaHR0cC1lcXVpdj0iWC1VQS1Db21wYXRpYmxlIiBjb250ZW50PSJJRT1lZGdlIj4KICAgICAgICA8bWV0YSBuYW1lPSJ2aWV3cG9ydCIgY29udGVudD0id2lkdGg9ZGV2aWNlLXdpZHRoLCBpbml0aWFsLXNjYWxlPTEuMCI+CiAgICAgICAgPHRpdGxlPkRvY3VtZW50PC90aXRsZT4KICAgIDwvaGVhZD4KCiAgICA8Ym9keT4KCiAgICA8L2JvZHk+Cgo8L2h0bWw+Cg==',
                filename: 'index.html',
                type: 'text/html',
                disposition: 'attachment',
              },
            ],
            categories: ['cake', 'pie', 'baking'],
            send_at: 1617260400,
            batch_id: 'AsdFgHjklQweRTYuIopzXcVBNm0aSDfGHjklmZcVbNMqWert1znmOP2asDFjkl',
            asm: { group_id: 12345, groups_to_display: [12345] },
            ip_pool_name: 'transactional email',
            mail_settings: {
              bypass_list_management: { enable: false },
              footer: { enable: false },
              sandbox_mode: { enable: false },
            },
            tracking_settings: {
              click_tracking: { enable: true, enable_text: false },
              open_tracking: { enable: true, substitution_tag: '%open-track%' },
              subscription_tracking: { enable: false },
            },
          },
        },
      },
    },
  },
}

export const PostMailSend400Response = {
  description: 'Mail Send bad response.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      examples: {
        'Unauthorized request': {
          value: { errors: [{ message: 'invalid request', field: 'null' }] },
        },
      },
    },
  },
}
export const PostMailSend401Response = {
  description: 'Mail Send unauthorized response.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      examples: {
        'Unauthorized request': {
          value: { errors: [{ message: 'authorization required', field: 'null' }] },
        },
      },
    },
  },
}
export const PostMailSend403Response = {
  description: 'Mail Send forbidden response.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      examples: {
        'Unauthorized request': {
          value: { errors: [{ message: 'access forbidden', field: 'null' }] },
        },
      },
    },
  },
}
export const PostMailSend404Response = {
  description: 'Mail Send not found response.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      examples: {
        'Unauthorized request': { value: { errors: [{ message: 'not found', field: 'null' }] } },
      },
    },
  },
}
export const PostMailSend405Response = {
  description: 'Mail Send method not allowed response.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      examples: {
        'Unauthorized request': {
          value: { errors: [{ message: 'method not allowed', field: 'null' }] },
        },
      },
    },
  },
}
export const PostMailSend413Response = {
  description: 'Mail Send content too large response.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      examples: {
        'Unauthorized request': {
          value: { errors: [{ message: 'content too large', field: 'null' }] },
        },
      },
    },
  },
}
export const PostMailSend500Response = {
  description: 'Mail send internal server error response.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      examples: {
        'Unauthorized request': { value: { errors: [{ message: 'internal server error' }] } },
      },
    },
  },
}
export const MailBatch2xxResponse = {
  description: 'Batch ID success response.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(MailBatchResponseSchema)),
      examples: { Success: { $ref: '#/components/examples/MailBatch2xx' } },
    },
  },
}
export const MailBatch400Response = {
  description: 'Batch ID bad response.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      examples: {
        'Bad request': { value: { errors: [{ message: 'invalid batch id', field: 'null' }] } },
      },
    },
  },
}
export const MailBatch401Response = {
  description: 'Batch ID unauthorized response.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      examples: {
        'Unauthorized request': {
          value: { errors: [{ message: 'authorization required', field: 'null' }] },
        },
      },
    },
  },
}
export const MailBatch403Response = {
  description: 'Batch ID forbidden response.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      examples: {
        'Unauthorized request': {
          value: { errors: [{ message: 'access forbidden', field: 'null' }] },
        },
      },
    },
  },
}
export const MailBatch404Response = {
  description: 'Batch ID not found response.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      examples: {
        'Unauthorized request': {
          value: { errors: [{ message: 'batch id not found', field: 'null' }] },
        },
      },
    },
  },
}
export const MailBatch405Response = {
  description: 'Get batch ID method not allowed response.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      examples: {
        'Unauthorized request': {
          value: { errors: [{ message: 'method not allowed', field: 'null' }] },
        },
      },
    },
  },
}
export const MailBatch500Response = {
  description: 'Get batch ID internal server error response.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      examples: {
        'Unauthorized request': {
          value: { errors: [{ message: 'internal server error', field: 'null' }] },
        },
      },
    },
  },
}

export const MailBatch2xxExample = {
  summary: 'A mail batch ID.',
  value: { batch_id: '123abc456def789hij0' },
}
