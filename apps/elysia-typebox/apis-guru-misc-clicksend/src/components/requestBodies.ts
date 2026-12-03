import { t } from 'elysia'

export const AddATestDeliveryReceiptBodyRequestBodySchema = t.Object(
  {
    url: t.String({
      description: "Your URL if using the push option or 'poll' if using the pull option.",
    }),
  },
  { example: { url: 'http://yourdomain.com' } },
)

export const CreateEmailCampaignBodyRequestBodySchema = t.Object(
  {
    from_email_address_id: t.Number({ description: 'The allowed email address id.' }),
    from_name: t.String({ description: 'The name that will appear on the email.' }),
    list_id: t.Number({ description: 'The list id you want to access.' }),
    name: t.String({ description: 'The name of the sender.' }),
    schedule: t.Optional(
      t.Number({
        description:
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      }),
    ),
    subject: t.String({ description: 'The subject of the email campaign.' }),
    template_id: t.Number({ description: 'The template id you want to use.' }),
  },
  {
    example: {
      body: '<p>This is a test</p>',
      from_email_address_id: 2,
      from_name: 'From name',
      list_id: 456,
      name: 'John Doe',
      subject: 'Lorem Ipsum',
      template_id: 31,
    },
  },
)

export const CreateResellerAccountBodyRequestBodySchema = t.Object(
  {
    account_name: t.String({ description: 'Your delivery to value.' }),
    country: t.String({ description: 'Client country.' }),
    password: t.String({ description: 'Your password.' }),
    user_email: t.String({ description: 'Your email.' }),
    user_first_name: t.String({ description: 'Your first name.' }),
    user_last_name: t.String({ description: 'Your last name.' }),
    user_phone: t.String({ description: 'Your phone number in E.164 format.' }),
    username: t.String({ description: 'Your username.' }),
  },
  {
    example: {
      account_name: 'The Awesome Company',
      country: 'US',
      password: 'pass',
      user_email: 'johndoe2@awesome.com',
      user_first_name: 'John',
      user_last_name: 'Doe',
      user_phone: '518-481-1002',
      username: 'johndoe2',
    },
  },
)

export const CreateAPostReturnAddressBodyRequestBodySchema = t.Object(
  {
    address_city: t.String({ description: 'Your address city.' }),
    address_country: t.String({ description: 'Two-letter country code defined in ISO 3166.' }),
    address_line_1: t.String({ description: 'Your address line 1.' }),
    address_line_2: t.Optional(t.String({ description: 'Your address line 2.' })),
    address_name: t.String({ description: 'Your address name.' }),
    address_postal_code: t.Number({ description: 'Your address postal code.' }),
    address_state: t.String({ description: 'Your address state.' }),
  },
  {
    example: {
      address_city: 'Flynn',
      address_country: 'AU',
      address_line_1: 'Maritime Avenue',
      address_line_2: '',
      address_name: 'John Smith',
      address_postal_code: 6302,
      address_state: 'WA',
    },
  },
)

export const CreateANewRuleBodyRequestBodySchema = t.Object(
  {
    action: t.String({ description: 'Action' }),
    action_address: t.String({ description: 'Action Address' }),
    dedicated_number: t.String({ description: 'Decicated Number' }),
    enabled: t.Number({ description: 'Enable' }),
    rule_name: t.String({ description: 'Rule Name' }),
  },
  {
    example: {
      action: 'EMAIL_FIXED',
      action_address: 'email@domain.com',
      dedicated_number: '+61298441484',
      enabled: 1,
      rule_name: 'Rule Name',
    },
  },
)

export const CreateANewRuleBody2RequestBodySchema = t.Object(
  {
    action: t.String({ description: 'Action.' }),
    action_address: t.String({ description: 'Action Address.' }),
    enabled: t.Number({ description: 'Enabled.' }),
    match_type: t.Number({
      description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
    }),
    rule_name: t.String({ description: 'Rule Name.' }),
  },
  {
    example: {
      action: 'EMAIL_FIXED',
      action_address: 'john@doe.com',
      enabled: 1,
      match_type: 3,
      rule_name: 'My Rule',
    },
  },
)

export const SendFaxBodyRequestBodySchema = t.Object(
  {
    country: t.Optional(t.String({ description: 'Recipient country.' })),
    custom_string: t.Optional(
      t.String({
        description: 'Your reference. Will be passed back with all replies and delivery reports.',
      }),
    ),
    file_url: t.String({ description: 'Your URL to your PDF file.' }),
    from: t.Optional(t.String({ description: 'Your sender id. Must be a valid fax number.' })),
    from_email: t.Optional(
      t.String({ description: 'An email address where the reply should be emailed to.' }),
    ),
    list_id: t.Optional(
      t.Number({
        description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
      }),
    ),
    messages: t.Array(t.Unknown(), { description: 'Your messages.' }),
    schedule: t.Optional(
      t.Number({
        description:
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      }),
    ),
    source: t.Optional(
      t.String({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." }),
    ),
    to: t.String({
      description:
        'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
    }),
  },
  {
    example: {
      file_url:
        'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
      messages: [
        {
          country: 'AF',
          custom_string: 'custom_string',
          from_email: 'will@smith.com',
          schedule: '1436874701',
          source: 'php',
          to: '+61261111111',
        },
        {
          country: 'AF',
          custom_string: 'custom_string',
          from_email: 'john@doe.com',
          schedule: '1436874701',
          source: 'php',
          to: '+61261111122',
        },
      ],
    },
  },
)
