import { t, type UnwrapSchema } from 'elysia'
import {
  GetCampaignStatsSchema,
  GetContactDetailsSchema,
  GetFolderSchema,
  GetListSchema,
} from '../../components/schemas'

export const ContactsModel = {
  getContactsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 1000, default: 50 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    modifiedSince: t.Optional(t.String()),
    createdSince: t.Optional(t.String()),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), { maxItems: 20 }),
    ),
    segmentId: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 })),
    listIds: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
    filter: t.Optional(t.String()),
  }),
  getContactsResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  createContactBody: t.Object({
    attributes: t.Optional(
      t.Record(t.String(), t.Union([t.Number(), t.String(), t.Boolean(), t.Array(t.String())]), {
        example: { COUNTRIES: ['India', 'China'], FNAME: 'Elly', LNAME: 'Roger' },
        description:
          'Pass the set of attributes and their values. The attribute\'s parameter should be passed in capital letter while creating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored. **These attributes must be present in your Brevo account**. For eg: **{"FNAME":"Elly", "LNAME":"Roger", "COUNTRIES": ["India","China"]}**\n',
      }),
    ),
    email: t.Optional(
      t.String({
        format: 'email',
        example: 'elly@example.com',
        description:
          'Email address of the user. **Mandatory if "ext_id"  & "SMS" field is not passed.**\n',
      }),
    ),
    emailBlacklisted: t.Optional(
      t.Boolean({
        example: false,
        description: 'Set this field to blacklist the contact for emails (emailBlacklisted = true)',
      }),
    ),
    ext_id: t.Optional(
      t.String({ example: 'externalId', description: 'Pass your own Id to create a contact.' }),
    ),
    listIds: t.Optional(
      t.Array(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 36,
          description: 'Id of the list to add the contact to',
        }),
        { description: 'Ids of the lists to add the contact to' },
      ),
    ),
    smsBlacklisted: t.Optional(
      t.Boolean({
        example: false,
        description: 'Set this field to blacklist the contact for SMS (smsBlacklisted = true)',
      }),
    ),
    smtpBlacklistSender: t.Optional(
      t.Array(t.String({ format: 'email' }), {
        description:
          'transactional email forbidden sender for contact. Use only for email Contact ( only available if updateEnabled = true )',
      }),
    ),
    updateEnabled: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Facilitate to update the existing contact in the same request (updateEnabled = true)',
        default: false,
      }),
    ),
    forceMerge: t.Optional(
      t.Boolean({
        example: true,
        description:
          'When true, if the contact being created shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
        default: false,
      }),
    ),
    getId: t.Optional(
      t.Boolean({
        example: true,
        description:
          'When true, the response returns the `id` of the surviving contact after merge.',
        default: false,
      }),
    ),
  }),
  createContactResponse201: t.Object({
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 122,
        description: 'ID of the contact when a new contact is created',
      }),
    ),
  }),
  getAttributesResponse200: t.Object({
    attributes: t.Array(
      t.Object({
        calculatedValue: t.Optional(
          t.String({
            example: 'COUNT[ORDER_ID,ORDER_DATE,==,NOW(-1)]',
            description: 'Calculated value formula',
          }),
        ),
        category: t.UnionEnum(['normal', 'transactional', 'category', 'calculated', 'global'], {
          example: 'category',
          description: 'Category of the attribute',
          default: undefined,
        }),
        enumeration: t.Optional(
          t.Array(
            t.Object({
              label: t.String({
                example: 'Women',
                description: 'Label of the "category" type attribute',
              }),
              value: t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 1,
                description:
                  'Numeric ID of the "category" type attribute value. Set to 0 when the raw value cannot be converted to an integer (for example non-numeric values such as "en" or "fr"). Refer to `valueStr` for the original string representation.',
              }),
              valueStr: t.String({
                example: '1',
                description:
                  'String representation of the "category" type attribute value. Always contains the original value as stored. Use this field when the attribute value is non-numeric (e.g. "en", "fr") or when you need the exact string form alongside the numeric `value`.',
              }),
            }),
            { description: 'Parameter only available for "category" type attributes.' },
          ),
        ),
        multiCategoryOptions: t.Optional(
          t.Array(
            t.String({
              example: 'USA',
              description: 'Options of the "multiple-choice" type attribute',
            }),
            { description: 'Parameter only available for "multiple-choice" type attributes.' },
          ),
        ),
        name: t.String({ example: 'LASTNAME', description: 'Name of the attribute' }),
        type: t.Optional(
          t.UnionEnum(['text', 'date', 'float', 'id', 'boolean', 'multiple-choice', 'user'], {
            example: 'text',
            description: 'Type of the attribute',
            default: undefined,
          }),
        ),
      }),
      { description: 'Listing of available contact attributes in your account' },
    ),
  }),
  getAttributesResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  updateAttributeParams: t.Object({
    attributeCategory: t.UnionEnum(['category', 'calculated', 'global', 'normal'], {
      default: undefined,
    }),
    multipleChoiceAttribute: t.String(),
  }),
  updateAttributeBody: t.Object({
    enumeration: t.Optional(
      t.Array(
        t.Object({
          label: t.String({ example: 'Men', description: 'Label of the value' }),
          value: t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'Id of the value',
          }),
        }),
        {
          description:
            'List of the values and labels that the attribute can take. **Use only if the attribute\'s category is "category"** None of the category options can exceed max 200 characters. For example, **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
        },
      ),
    ),
    multiCategoryOptions: t.Optional(
      t.Array(t.String(), {
        description:
          'Use this option to add multiple-choice attributes options only if the attribute\'s category is "normal". **This option is specifically designed for updating multiple-choice attributes. None of the multicategory options can exceed max 200 characters.**. For example: **["USA","INDIA"]**\n',
      }),
    ),
    value: t.Optional(
      t.String({
        example: 'COUNT[BLACKLISTED,BLACKLISTED,<,NOW()]',
        description:
          "Value of the attribute to update. **Use only if the attribute's category is 'calculated' or 'global'**\n",
      }),
    ),
  }),
  updateAttributeResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  updateAttributeResponse404: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  createAttributeParams: t.Object({
    attributeCategory: t.UnionEnum(
      ['normal', 'transactional', 'category', 'calculated', 'global'],
      { default: undefined },
    ),
    multipleChoiceAttribute: t.String(),
  }),
  createAttributeBody: t.Object({
    enumeration: t.Optional(
      t.Array(
        t.Object({
          label: t.String({ example: 'Women', description: 'Label of the value' }),
          value: t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'Id of the value',
          }),
        }),
        {
          description:
            'List of values and labels that the attribute can take. **Use only if the attribute\'s category is "category"**. None of the category options can exceed max 200 characters. For example: **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
        },
      ),
    ),
    isRecurring: t.Optional(
      t.Boolean({
        example: true,
        description:
          "Type of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
      }),
    ),
    multiCategoryOptions: t.Optional(
      t.Array(t.String(), {
        description:
          'List of options you want to add for multiple-choice attribute. **Use only if the attribute\'s category is "normal" and attribute\'s type is "multiple-choice". None of the multicategory options can exceed max 200 characters.** For example: **["USA","INDIA"]**\n',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        ['text', 'date', 'float', 'boolean', 'id', 'category', 'multiple-choice', 'user'],
        {
          example: 'text',
          description:
            "Type of the attribute. **Use only if the attribute's category is 'normal', 'category' or 'transactional'** Type **user and multiple-choice** is only available if the category is **normal** attribute Type **id** is only available if the category is **transactional** attribute Type **category** is only available if the category is **category** attribute\n",
          default: undefined,
        },
      ),
    ),
    value: t.Optional(
      t.String({
        example: 'COUNT[BLACKLISTED,BLACKLISTED,<,NOW()]',
        description:
          "Value of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
      }),
    ),
  }),
  createAttributeResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  deleteAttributeParams: t.Object({
    attributeCategory: t.UnionEnum(
      ['normal', 'transactional', 'category', 'calculated', 'global'],
      { default: undefined },
    ),
    multipleChoiceAttribute: t.String(),
  }),
  deleteAttributeResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  deleteAttributeResponse404: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  deleteMultiAttributeOptionsParams: t.Object({
    attributeCategory: t.Literal('multiple-choice'),
    multipleChoiceAttribute: t.String(),
    multipleChoiceAttributeOption: t.String(),
  }),
  deleteMultiAttributeOptionsResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  deleteMultiAttributeOptionsResponse404: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  updateBatchContactsBody: t.Object({
    contacts: t.Optional(
      t.Array(
        t.Object({
          attributes: t.Optional(
            t.Record(t.String(), t.Unknown(), {
              example: { EMAIL: 'newemail@domain.com', FNAME: 'Ellie', LNAME: 'Roger' },
              description:
                'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attribtes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger"}**. Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
            }),
          ),
          email: t.Optional(
            t.String({
              format: 'email',
              example: 'elly@example.com',
              description:
                'Email address of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
            }),
          ),
          emailBlacklisted: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
            }),
          ),
          ext_id: t.Optional(
            t.String({
              example: 'UpdateExternalId',
              description: 'Pass your own Id to update ext_id of a contact.',
            }),
          ),
          id: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 31,
              description:
                'id of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
            }),
          ),
          listIds: t.Optional(
            t.Array(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 65,
                description: 'Id of the list to add the contact to',
              }),
              { description: 'Ids of the lists to add the contact to' },
            ),
          ),
          sms: t.Optional(
            t.String({
              example: '+91xxxxxxxxxx',
              description:
                'SMS of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
            }),
          ),
          smsBlacklisted: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
            }),
          ),
          smtpBlacklistSender: t.Optional(
            t.Array(t.String({ format: 'email' }), {
              description:
                'transactional email forbidden sender for contact. Use only for email Contact',
            }),
          ),
          unlinkListIds: t.Optional(
            t.Array(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 36,
                description: 'Id of the list to remove the contact from',
              }),
              { description: 'Ids of the lists to remove the contact from' },
            ),
          ),
        }),
        { description: 'List of contacts to be updated' },
      ),
    ),
  }),
  updateBatchContactsResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  createDoiContactBody: t.Object({
    attributes: t.Optional(
      t.Record(t.String(), t.Union([t.Number(), t.String(), t.Boolean(), t.Array(t.String())]), {
        example: { COUNTRIES: ['India', 'China'], FNAME: 'Elly', LNAME: 'Roger' },
        description:
          "Pass the set of attributes and their values. **These attributes must be present in your Brevo account**. For eg. **{'FNAME':'Elly', 'LNAME':'Roger', 'COUNTRIES': ['India','China']}**\n",
      }),
    ),
    contactPixelTrackingConsent: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Consent of the DOI recipient for open (pixel) and click tracking in the double opt-in confirmation email, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
      }),
    ),
    email: t.String({
      format: 'email',
      example: 'elly@example.com',
      description:
        'Email address where the confirmation email will be sent. This email address will be the identifier for all other contact attributes.',
    }),
    excludeListIds: t.Optional(
      t.Array(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 36,
          description: 'Id of the list',
        }),
        { description: 'Lists under user account where contact should not be added' },
      ),
    ),
    includeListIds: t.Array(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 36,
        description: 'Id of the list',
      }),
      { description: 'Lists under user account where contact should be added' },
    ),
    redirectionUrl: t.String({
      format: 'url',
      example: 'http://requestb.in/173lyyx1',
      description:
        'URL of the web page that user will be redirected to after clicking on the double opt in URL. When editing your DOI template you can reference this URL by using the tag **{{ params.DOIurl }}**.\n',
    }),
    templateId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 2,
      description: 'Id of the Double opt-in (DOI) template',
    }),
  }),
  createDoiContactResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  requestContactExportBody: t.Object({
    customContactFilter: t.Object(
      {
        actionForContacts: t.Optional(
          t.UnionEnum(['allContacts', 'subscribed', 'unsubscribed', 'unsubscribedPerList'], {
            description:
              '**Mandatory if neither actionForEmailCampaigns nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of the provided action, restricted to the contacts selected by the other filters below. * **allContacts** - Fetch all the selected contacts. * **subscribed & unsubscribed** - Fetch the subscribed / unsubscribed (blacklisted via any means) contacts among the selected contacts. * **unsubscribedPerList** - Fetch the contacts that are unsubscribed from the given listId only; this action requires listId.\n\nThe selection must be narrowed by at least one of **listId**, **segmentId**, **modifiedSince** or **createdSince**. Any of them can be combined with the action, so for example `unsubscribed` together with `modifiedSince` exports the contacts that are currently blocklisted and were modified after the given date-time, with no list or segment involved.\n',
            default: undefined,
          }),
        ),
        actionForEmailCampaigns: t.Optional(
          t.UnionEnum(
            [
              'openers',
              'nonOpeners',
              'clickers',
              'nonClickers',
              'unsubscribed',
              'hardBounces',
              'softBounces',
            ],
            {
              description:
                '**Mandatory if neither actionForContacts nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of provided action applied on email campaigns. * **openers & nonOpeners** - emailCampaignId is mandatory. Fetch the list of readers / non-readers for a particular email campaign. * **clickers & nonClickers** - emailCampaignId is mandatory. Fetch the list of clickers / non-clickers for a particular email campaign. * **unsubscribed** - emailCampaignId is mandatory. Fetch the list of all unsubscribed (blacklisted via any means) contacts for a particular email campaign. * **hardBounces & softBounces** - emailCampaignId is optional. Fetch the list of hard bounces / soft bounces for a particular / all email campaign(s).\n',
              default: undefined,
            },
          ),
        ),
        actionForSmsCampaigns: t.Optional(
          t.UnionEnum(['hardBounces', 'softBounces', 'unsubscribed'], {
            description:
              '**Mandatory if neither actionForContacts nor actionForEmailCampaigns is passed.** This will export the contacts on the basis of provided action applied on sms campaigns. * **unsubscribed** - Fetch the list of all unsubscribed (blacklisted via any means) contacts for all / particular sms campaigns. * **hardBounces & softBounces** - Fetch the list of hard bounces / soft bounces for all / particular sms campaigns.\n',
            default: undefined,
          }),
        ),
        createdSince: t.Optional(
          t.Date({
            example: '2026-10-01T00:00:00.000Z',
            description:
              'Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts created after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset.\n',
          }),
        ),
        emailCampaignId: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 12,
            description:
              'Considered only if **actionForEmailCampaigns** is passed, ignored otherwise. **Mandatory if action is one of the following - openers, nonOpeners, clickers, nonClickers, unsubscribed.** The id of the email campaign for which the corresponding action shall be applied in the filter.\n',
          }),
        ),
        listId: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2,
            description:
              'ID of the list. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
          }),
        ),
        modifiedSince: t.Optional(
          t.Date({
            example: '2026-10-01T00:00:00.000Z',
            description:
              "Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts modified after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset. Note that a contact's modification date changes on any update, not only on a subscription change.\n",
          }),
        ),
        segmentId: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2,
            description:
              'ID of the segment. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
          }),
        ),
        smsCampaignId: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 12,
            description:
              'Considered only if **actionForSmsCampaigns** is passed, ignored otherwise. The id of sms campaign for which the corresponding action shall be applied in the filter.\n',
          }),
        ),
      },
      { description: 'Set the filter for the contacts to be exported.\n' },
    ),
    disableNotification: t.Optional(
      t.Boolean({
        example: false,
        description:
          'To avoid generating the email notification upon contact export, pass **true**',
        default: false,
      }),
    ),
    exportAttributes: t.Optional(
      t.Array(t.String({ example: 'NAME' }), {
        description:
          "List of all the attributes that you want to export. **These attributes must be present in your contact database. It is required if exportMandatoryAttributes is set false. ** For example: **['fname', 'lname', 'email']**\n",
      }),
    ),
    exportMandatoryAttributes: t.Optional(
      t.Boolean({
        example: false,
        description: 'To export mandatory attributes like EMAIL, ADDED_TIME, MODIFIED_TIME',
        default: true,
      }),
    ),
    exportMetadata: t.Optional(
      t.Array(t.String({ example: '_listIds' }), {
        description: 'Export metadata of contacts such as _listIds, ADDED_TIME, MODIFIED_TIME.',
      }),
    ),
    exportDateInUTC: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Specifies whether the date fields createdAt, modifiedAt in the exported data should be returned in UTC format.',
        default: false,
      }),
    ),
    exportSubscriptionStatus: t.Optional(
      t.Array(t.String({ example: 'email_marketing' }), {
        description:
          'Export subscription status of contacts for email & sms marketting. Pass email_marketing to obtain the marketing email subscription status & sms_marketing to retrieve the marketing SMS status of the contact.',
      }),
    ),
    notifyUrl: t.Optional(
      t.String({
        format: 'url',
        example: 'http://requestb.in/173lyyx1',
        description:
          'Webhook that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
      }),
    ),
  }),
  requestContactExportResponse202: t.Object({
    processId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 78,
      description: 'Id of the process created',
    }),
  }),
  requestContactExportResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getFoldersQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 50, default: 10 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  getFoldersResponse200: t.Object({
    count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 10,
        description: 'Number of folders available in your account',
      }),
    ),
    folders: t.Optional(t.Array(GetFolderSchema)),
  }),
  getFoldersResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  createFolderResponse201: t.Object({
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 5,
      description: 'ID of the object created',
    }),
  }),
  createFolderResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getFolderParams: t.Object({
    folderId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getFolderResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  updateFolderParams: t.Object({
    folderId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateFolderResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  deleteFolderParams: t.Object({
    folderId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteFolderResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getFolderListsParams: t.Object({
    folderId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getFolderListsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 50, default: 10 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  getFolderListsResponse200: t.Object({
    count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 6,
        description: 'Number of lists in the folder',
      }),
    ),
    lists: t.Optional(t.Array(GetListSchema)),
  }),
  getFolderListsResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  importContactsBody: t.Object({
    disableNotification: t.Optional(
      t.Boolean({ example: false, description: 'To disable email notification', default: false }),
    ),
    emailBlacklist: t.Optional(
      t.Boolean({
        example: false,
        description: 'To blacklist all the contacts for email',
        default: false,
      }),
    ),
    emptyContactsAttributes: t.Optional(
      t.Boolean({
        example: true,
        description:
          'To facilitate the choice to erase any attribute of the existing contacts with empty value. emptyContactsAttributes = true means the empty fields in your import will erase any attribute that currently contain data in Brevo, & emptyContactsAttributes = false means the empty fields will not affect your existing data ( **only available if `updateExistingContacts` set to true **)\n',
        default: false,
      }),
    ),
    fileBody: t.Optional(
      t.String({
        example:
          'NAME;SURNAME;EMAIL\nSmith;John;john.smith@example.com\nRoger;Ellie;ellie36@example.com',
        description:
          '**Mandatory if fileUrl and jsonBody is not defined.** CSV content to be imported. Use semicolon to separate multiple attributes. **Maximum allowed file body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of file body size while parsing. Please use fileUrl instead to import bigger files.\n',
      }),
    ),
    fileUrl: t.Optional(
      t.String({
        format: 'url',
        example: 'https://importfile.domain.com',
        description:
          '**Mandatory if fileBody and jsonBody is not defined.** URL of the file to be imported (**no local file**). Possible file formats: #### .txt, .csv, .json\n',
      }),
    ),
    jsonBody: t.Optional(
      t.Array(
        t.Object(
          {
            attributes: t.Optional(
              t.Object({}, { description: 'List of attributes to be imported' }),
            ),
            email: t.Optional(t.String()),
          },
          {
            example: {
              attributes: {
                BIRTHDAY: '11/02/1989',
                COUNTRY: 'DE',
                FNAME: 'Dicky',
                LANDLINE_NUMBER: '33689965433',
                LNAME: 'Noemi',
                PREFERED_COLOR: 'BLACK',
                SMS: '33689965433',
                WHATSAPP: '33689965433',
              },
              email: 'ndicky0@ocn.ne.jp',
            },
          },
        ),
        {
          description:
            '**Mandatory if fileUrl and fileBody is not defined.** JSON content to be imported. **Maximum allowed json body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of json body size while parsing. Please use fileUrl instead to import bigger files.\n',
        },
      ),
    ),
    listIds: t.Optional(
      t.Array(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 76,
          description: 'List Id in which the contacts shall be imported',
        }),
        {
          description:
            '**Mandatory if newList is not defined.** Ids of the lists in which the contacts shall be imported. For example, **[2, 4, 7]**.\n',
        },
      ),
    ),
    consentGroupIds: t.Optional(
      t.Array(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'Consent group Id',
        }),
        {
          description:
            '**Optional.** Ids of the consent groups to which all imported contacts will be added. Requires consent groups to be enabled for the organisation. For example, **[1, 3]**.\n',
        },
      ),
    ),
    newList: t.Optional(
      t.Object(
        {
          folderId: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 2,
              description:
                'Id of the folder where this new list shall be created. **Mandatory if listName is not empty**\n',
            }),
          ),
          listName: t.Optional(
            t.String({
              example: 'ContactImport - 2017-05',
              description:
                'List with listName will be created first and users will be imported in it. **Mandatory if listIds is empty**.\n',
            }),
          ),
        },
        {
          description:
            'To create a new list and import the contacts into it, pass the listName and an optional folderId.',
        },
      ),
    ),
    notifyUrl: t.Optional(
      t.String({
        format: 'url',
        example: 'http://requestb.in/173lyyx1',
        description:
          'URL that will be called once the import process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
      }),
    ),
    smsBlacklist: t.Optional(
      t.Boolean({
        example: false,
        description: 'To blacklist all the contacts for sms',
        default: false,
      }),
    ),
    updateExistingContacts: t.Optional(
      t.Boolean({
        example: true,
        description: 'To facilitate the choice to update the existing contacts',
        default: true,
      }),
    ),
  }),
  importContactsResponse202: t.Object({
    processId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 78,
      description: 'Id of the process created',
    }),
  }),
  importContactsResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getListsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 50, default: 10 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  getListsResponse200: t.Object({
    count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 150,
        description: 'Number of lists in your account',
      }),
    ),
    lists: t.Optional(
      t.Array(
        t.Intersect([
          GetListSchema,
          t.Object({
            folderId: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 2,
              description: 'ID of the folder',
            }),
          }),
        ]),
        { description: 'Listing of all the lists available in your account' },
      ),
    ),
  }),
  getListsResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  createListBody: t.Object({
    folderId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 2,
      description: 'Id of the parent folder in which this list is to be created',
    }),
    name: t.String({ example: 'Magento Customer - ES', description: 'Name of the list' }),
  }),
  createListResponse201: t.Object({
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 5,
      description: 'ID of the object created',
    }),
  }),
  createListResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getListParams: t.Object({ listId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  getListQuery: t.Object({ startDate: t.Optional(t.String()), endDate: t.Optional(t.String()) }),
  getListResponse200: t.Intersect([
    GetListSchema,
    t.Object({
      campaignStats: t.Optional(
        t.Array(
          t.Object({
            campaignId: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 143,
              description: 'ID of the campaign',
            }),
            stats: GetCampaignStatsSchema,
          }),
        ),
      ),
      createdAt: t.String({
        example: '2017-03-13T17:05:09Z',
        description: 'Creation UTC date-time of the list (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      }),
      dynamicList: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Status telling if the list is dynamic or not (true=dynamic, false=not dynamic)',
        }),
      ),
      folderId: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description: 'ID of the folder',
      }),
    }),
  ]),
  getListResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  updateListParams: t.Object({ listId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  updateListBody: t.Object({
    folderId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description:
          'Id of the folder in which the list is to be moved. Either of the two parameters (name, folderId) can be updated at a time.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Magento Customer - ES',
        description:
          'Name of the list. Either of the two parameters (name, folderId) can be updated at a time.',
      }),
    ),
  }),
  updateListResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  deleteListParams: t.Object({ listId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  deleteListResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getContactsFromListParams: t.Object({
    listId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getContactsFromListQuery: t.Object({
    modifiedSince: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 500, default: 50 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  getContactsFromListResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  addContactToListParams: t.Object({
    listId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  addContactToListBody: t.Union([
    t.Object({
      emails: t.Optional(
        t.Array(
          t.String({
            format: 'email',
            example: 'john.smith@contact.com',
            description: 'Email to add to a list',
          }),
          {
            minItems: 1,
            maxItems: 150,
            description:
              'Emails to add to a list. You can pass a **maximum of 150 emails** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
          },
        ),
      ),
    }),
    t.Object({
      ids: t.Optional(
        t.Array(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 10,
            description: 'ID to add to a list',
          }),
          {
            minItems: 1,
            maxItems: 150,
            description:
              'IDs to add to a list. You can pass a **maximum of 150 IDs** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
          },
        ),
      ),
    }),
    t.Object({
      extIds: t.Optional(
        t.Array(t.String({ example: 'ext132', description: 'EXT_ID to add to a list' }), {
          minItems: 1,
          maxItems: 150,
          description:
            'EXT_ID attributes to add to a list. You can pass a **maximum of 150 EXT_ID attributes** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
        }),
      ),
    }),
  ]),
  addContactToListResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  removeContactFromListParams: t.Object({
    listId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeContactFromListBody: t.Union([
    t.Object({
      emails: t.Optional(
        t.Array(
          t.String({
            format: 'email',
            example: 'john.smith@contact.com',
            description: 'Email to remove from a list',
          }),
          {
            minItems: 1,
            maxItems: 150,
            description:
              "**Required if 'all' is false and 'ids', 'extIds' are empty.** Emails to remove from a list. You can pass a **maximum of 150 emails** for removal in one request.\n",
          },
        ),
      ),
    }),
    t.Object({
      ids: t.Optional(
        t.Array(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 10,
            description: 'ID to remove from a list',
          }),
          {
            minItems: 1,
            maxItems: 150,
            description:
              "**Required if 'all' is false and 'emails', 'extIds' are empty.** IDs to remove from a list. You can pass a **maximum of 150 IDs** for removal in one request.\n",
          },
        ),
      ),
    }),
    t.Object({
      all: t.Optional(
        t.Boolean({
          example: true,
          description:
            "**Required if 'emails', 'extIds' and 'ids' are empty.** Remove all existing contacts from a list. A process will be created in this scenario. You can fetch the process details to know about the progress\n",
        }),
      ),
    }),
    t.Object({
      extIds: t.Optional(
        t.Array(t.String({ example: 'ext132', description: 'EXT_ID to remove from a list' }), {
          minItems: 1,
          maxItems: 150,
          description:
            "**Required if 'all' is false, 'ids' and 'emails' are empty.** EXT_ID attributes to remove from a list. You can pass a **maximum of 150 EXT_ID attributes** for removal in one request.\n",
        }),
      ),
    }),
  ]),
  removeContactFromListResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getSegmentsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 50, default: 10 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  getSegmentsResponse200: t.Object({
    count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 10,
        description: 'Number of Segments in your account',
      }),
    ),
    segments: t.Optional(
      t.Array(
        t.Object({
          categoryName: t.String({
            example: 'New Category',
            description: 'Name of the Segment Category',
          }),
          id: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 23,
            description: 'ID of the segment',
          }),
          segmentName: t.String({ example: 'My Segment', description: 'Name of the Segment' }),
          updatedAt: t.Optional(
            t.String({
              example: '2017-03-13T17:05:09Z',
              description: 'Last update UTC date-time of the segment (YYYY-MM-DDTHH:mm:ss.SSSZ)',
            }),
          ),
        }),
        { description: 'Listing of all the segments available in your account' },
      ),
    ),
  }),
  getSegmentsResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getConsentGroupsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 50, default: 10 })),
    offset: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, default: 0 }),
    ),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
    signupMode: t.Optional(t.UnionEnum(['manual', 'automatic'], { default: undefined })),
  }),
  getConsentGroupParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateConsentGroupParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteConsentGroupParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getContactInfoParams: t.Object({
    identifier: t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]),
  }),
  getContactInfoQuery: t.Object({
    identifierType: t.Optional(
      t.UnionEnum(
        ['email_id', 'phone_id', 'contact_id', 'ext_id', 'whatsapp_id', 'landline_number_id'],
        { default: undefined },
      ),
    ),
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
  }),
  getContactInfoResponse200: t.Intersect([
    GetContactDetailsSchema,
    t.Object({
      statistics: t.Object(
        {
          clicked: t.Optional(
            t.Array(
              t.Object({
                campaignId: t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 3,
                  description: 'ID of the campaign which generated the event',
                }),
                links: t.Array(
                  t.Object({
                    count: t.Integer({
                      format: 'int64',
                      maximum: 9007199254740991,
                      example: 1,
                      description: 'Number of clicks on this link for the campaign',
                    }),
                    eventTime: t.String({
                      example: '2017-03-12T20:15:13Z',
                      description: 'UTC date-time of the event',
                    }),
                    ip: t.String({
                      example: '165.87.3.15',
                      description: 'IP from which the user has clicked on the link',
                    }),
                    url: t.String({
                      example: 'www.myshop.com',
                      description: 'URL of the clicked link',
                    }),
                  }),
                  { description: 'Listing of the clicked links for the campaign' },
                ),
              }),
              { description: 'Listing of the clicks generated by the contact' },
            ),
          ),
          complaints: t.Optional(
            t.Array(
              t.Object({
                campaignId: t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 3,
                  description: 'ID of the campaign which generated the event',
                }),
                eventTime: t.String({
                  example: '2017-03-12T20:15:13Z',
                  description: 'UTC date-time of the event',
                }),
              }),
              { description: 'Listing of the complaints generated by the contact' },
            ),
          ),
          delivered: t.Optional(
            t.Array(
              t.Object({
                campaignId: t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 3,
                  description: 'ID of the campaign which generated the event',
                }),
                eventTime: t.String({
                  example: '2017-03-12T20:15:13Z',
                  description: 'UTC date-time of the event',
                }),
              }),
              { description: 'Listing of the delivered campaign for the contact' },
            ),
          ),
          hardBounces: t.Optional(
            t.Array(
              t.Object({
                campaignId: t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 3,
                  description: 'ID of the campaign which generated the event',
                }),
                eventTime: t.String({
                  example: '2017-03-12T20:15:13Z',
                  description: 'UTC date-time of the event',
                }),
              }),
              { description: 'Listing of the hard bounces generated by the contact' },
            ),
          ),
          messagesSent: t.Optional(
            t.Array(
              t.Object({
                campaignId: t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 3,
                  description: 'ID of the campaign which generated the event',
                }),
                eventTime: t.String({
                  example: '2017-03-12T20:15:13Z',
                  description: 'UTC date-time of the event',
                }),
              }),
              { description: 'Listing of the sent campaign for the contact' },
            ),
          ),
          opened: t.Optional(
            t.Array(
              t.Object({
                campaignId: t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 3,
                  description: 'ID of the campaign which generated the event',
                }),
                count: t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 1,
                  description: 'Number of openings for the campaign',
                }),
                eventTime: t.String({
                  example: '2017-03-12T20:15:13Z',
                  description: 'UTC date-time of the event',
                }),
                ip: t.String({
                  example: '165.87.3.15',
                  description: 'IP from which the user has opened the email',
                }),
              }),
              { description: 'Listing of the openings generated by the contact' },
            ),
          ),
          softBounces: t.Optional(
            t.Array(
              t.Object({
                campaignId: t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 3,
                  description: 'ID of the campaign which generated the event',
                }),
                eventTime: t.String({
                  example: '2017-03-12T20:15:13Z',
                  description: 'UTC date-time of the event',
                }),
              }),
              { description: 'Listing of the soft bounces generated by the contact' },
            ),
          ),
          transacAttributes: t.Optional(
            t.Array(t.Object({}), {
              description: 'Listing of the transactional attributes for the contact',
            }),
          ),
          unsubscriptions: t.Optional(
            t.Object(
              {
                adminUnsubscription: t.Array(
                  t.Object({
                    eventTime: t.String({
                      example: '2017-03-12T20:15:13Z',
                      description: 'UTC date-time of the event',
                    }),
                    ip: t.Optional(
                      t.String({
                        example: '165.87.3.15',
                        description: 'IP from which the user has been unsubscribed',
                      }),
                    ),
                  }),
                  { description: 'Contact has been unsubscribed from the administrator' },
                ),
                userUnsubscription: t.Array(
                  t.Object({
                    campaignId: t.Integer({
                      format: 'int64',
                      maximum: 9007199254740991,
                      example: 3,
                      description: 'ID of the campaign which generated the event',
                    }),
                    eventTime: t.String({
                      example: '2017-03-12T20:15:13Z',
                      description: 'UTC date-time of the event',
                    }),
                    ip: t.Optional(
                      t.String({
                        example: '165.87.3.15',
                        description: 'IP from which the user has unsubscribed',
                      }),
                    ),
                  }),
                  { description: 'Contact unsubscribe via unsubscription link in a campaign' },
                ),
              },
              { description: 'Listing of the unsubscription for the contact' },
            ),
          ),
        },
        { description: 'Campaign statistics of the contact' },
      ),
    }),
  ]),
  getContactInfoResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  updateContactParams: t.Object({
    identifier: t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]),
  }),
  updateContactQuery: t.Object({
    identifierType: t.Optional(
      t.UnionEnum(
        ['email_id', 'contact_id', 'ext_id', 'phone_id', 'whatsapp_id', 'landline_number_id'],
        { default: undefined },
      ),
    ),
  }),
  updateContactBody: t.Object({
    attributes: t.Optional(
      t.Record(t.String(), t.Union([t.Number(), t.String(), t.Boolean(), t.Array(t.String())]), {
        example: {
          COUNTRIES: ['India', 'China'],
          EMAIL: 'newemail@domain.com',
          FNAME: 'Ellie',
          LNAME: 'Roger',
        },
        description:
          'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attributes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger", "COUNTRIES":["India","China"]}**. The attribute\'s parameter should be passed in capital letter while updating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored .Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
      }),
    ),
    emailBlacklisted: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
      }),
    ),
    ext_id: t.Optional(
      t.String({
        example: 'updateExternalId',
        description: 'Pass your own Id to update ext_id of a contact.',
      }),
    ),
    listIds: t.Optional(
      t.Array(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 65,
          description: 'Id of the list to add the contact to',
        }),
        { description: 'Ids of the lists to add the contact to' },
      ),
    ),
    smsBlacklisted: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
      }),
    ),
    smtpBlacklistSender: t.Optional(
      t.Array(t.String({ format: 'email' }), {
        description: 'transactional email forbidden sender for contact. Use only for email Contact',
      }),
    ),
    unlinkListIds: t.Optional(
      t.Array(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 36,
          description: 'Id of the list to remove the contact from',
        }),
        { description: 'Ids of the lists to remove the contact from' },
      ),
    ),
    forceMerge: t.Optional(
      t.Boolean({
        example: true,
        description:
          'When true, if the contact being updated shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
        default: false,
      }),
    ),
  }),
  deleteContactParams: t.Object({
    identifier: t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]),
  }),
  deleteContactQuery: t.Object({
    identifierType: t.Optional(
      t.UnionEnum(
        ['email_id', 'contact_id', 'ext_id', 'phone_id', 'whatsapp_id', 'landline_number_id'],
        { default: undefined },
      ),
    ),
  }),
  deleteContactResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getContactStatsParams: t.Object({
    identifier: t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]),
  }),
  getContactStatsQuery: t.Object({
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
  }),
  getContactStatsResponse200: t.Object(
    {
      clicked: t.Optional(
        t.Array(
          t.Object({
            campaignId: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 3,
              description: 'ID of the campaign which generated the event',
            }),
            links: t.Array(
              t.Object({
                count: t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 1,
                  description: 'Number of clicks on this link for the campaign',
                }),
                eventTime: t.String({
                  example: '2017-03-12T20:15:13Z',
                  description: 'UTC date-time of the event',
                }),
                ip: t.String({
                  example: '165.87.3.15',
                  description: 'IP from which the user has clicked on the link',
                }),
                url: t.String({
                  example: 'www.myshop.com',
                  description: 'URL of the clicked link',
                }),
              }),
            ),
          }),
        ),
      ),
      complaints: t.Optional(
        t.Array(
          t.Object({
            campaignId: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 3,
              description: 'ID of the campaign which generated the event',
            }),
            eventTime: t.String({
              example: '2017-03-12T20:15:13Z',
              description: 'UTC date-time of the event',
            }),
          }),
        ),
      ),
      delivered: t.Optional(
        t.Array(
          t.Object({
            campaignId: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 3,
              description: 'ID of the campaign which generated the event',
            }),
            eventTime: t.String({
              example: '2017-03-12T20:15:13Z',
              description: 'UTC date-time of the event',
            }),
          }),
        ),
      ),
      hardBounces: t.Optional(
        t.Array(
          t.Object({
            campaignId: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 3,
              description: 'ID of the campaign which generated the event',
            }),
            eventTime: t.String({
              example: '2017-03-12T20:15:13Z',
              description: 'UTC date-time of the event',
            }),
          }),
        ),
      ),
      messagesSent: t.Optional(
        t.Array(
          t.Object({
            campaignId: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 3,
              description: 'ID of the campaign which generated the event',
            }),
            eventTime: t.String({
              example: '2017-03-12T20:15:13Z',
              description: 'UTC date-time of the event',
            }),
          }),
        ),
      ),
      opened: t.Optional(
        t.Array(
          t.Object({
            campaignId: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 3,
              description: 'ID of the campaign which generated the event',
            }),
            count: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 3,
              description: 'Number of openings of the campaign',
            }),
            eventTime: t.String({
              example: '2017-03-12T20:15:13Z',
              description: 'UTC date-time of the event',
            }),
            ip: t.String({
              example: '165.87.3.15',
              description: 'IP from which the user has opened the campaign',
            }),
          }),
        ),
      ),
      softBounces: t.Optional(
        t.Array(
          t.Object({
            campaignId: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 3,
              description: 'ID of the campaign which generated the event',
            }),
            eventTime: t.String({
              example: '2017-03-12T20:15:13Z',
              description: 'UTC date-time of the event',
            }),
          }),
        ),
      ),
      transacAttributes: t.Optional(
        t.Array(
          t.Object({
            orderDate: t.Date({ example: '2017-03-12', description: 'Date of the order' }),
            orderId: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 248,
              description: 'ID of the order',
            }),
            orderPrice: t.Number({
              format: 'float',
              example: 24.99,
              description: 'Price of the order',
            }),
          }),
        ),
      ),
      unsubscriptions: t.Optional(
        t.Object({
          adminUnsubscription: t.Array(
            t.Object({
              eventTime: t.String({
                example: '2017-03-12T20:15:13Z',
                description: 'UTC date-time of the event',
              }),
              ip: t.Optional(
                t.String({
                  example: '165.87.3.15',
                  description: 'IP from which the user has been unsubscribed',
                }),
              ),
            }),
            { description: 'Contact has been unsubscribed from the administrator' },
          ),
          userUnsubscription: t.Array(
            t.Object({
              campaignId: t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 3,
                description: 'ID of the campaign which generated the event',
              }),
              eventTime: t.String({
                example: '2017-03-12T20:15:13Z',
                description: 'UTC date-time of the event',
              }),
              ip: t.Optional(
                t.String({
                  example: '165.87.3.15',
                  description: 'IP from which the user has unsubscribed',
                }),
              ),
            }),
            { description: 'Contact has unsubscribed via the unsubscription link in the email' },
          ),
        }),
      ),
    },
    { description: 'Campaign Statistics for the contact' },
  ),
  getContactStatsResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
} as const

export type ContactsModel = {
  [k in keyof typeof ContactsModel]: UnwrapSchema<(typeof ContactsModel)[k]>
}
