import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateUpdateFolderSchema,
  CreateConsentGroupRequestSchema,
  UpdateConsentGroupRequestSchema,
} from '../components'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        modifiedSince: Type.Optional(Type.String()),
        createdSince: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        ids: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { maxItems: 20 },
          ),
        ),
        segmentId: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        listIds: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        filter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts',
    tbValidator(
      'json',
      Type.Object({
        attributes: Type.Optional(
          Type.Record(
            Type.String(),
            Type.Union([Type.Number(), Type.String(), Type.Boolean(), Type.Array(Type.String())]),
            {
              description:
                'Pass the set of attributes and their values. The attribute\'s parameter should be passed in capital letter while creating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored. **These attributes must be present in your Brevo account**. For eg: **{"FNAME":"Elly", "LNAME":"Roger", "COUNTRIES": ["India","China"]}**\n',
              examples: [{ COUNTRIES: ['India', 'China'], FNAME: 'Elly', LNAME: 'Roger' }],
            },
          ),
        ),
        email: Type.Optional(
          Type.String({
            format: 'email',
            description:
              'Email address of the user. **Mandatory if "ext_id"  & "SMS" field is not passed.**\n',
            examples: ['elly@example.com'],
          }),
        ),
        emailBlacklisted: Type.Optional(
          Type.Boolean({
            description:
              'Set this field to blacklist the contact for emails (emailBlacklisted = true)',
            examples: [false],
          }),
        ),
        ext_id: Type.Optional(
          Type.String({
            description: 'Pass your own Id to create a contact.',
            examples: ['externalId'],
          }),
        ),
        listIds: Type.Optional(
          Type.Array(
            Type.Integer({ description: 'Id of the list to add the contact to', examples: [36] }),
            { description: 'Ids of the lists to add the contact to' },
          ),
        ),
        smsBlacklisted: Type.Optional(
          Type.Boolean({
            description: 'Set this field to blacklist the contact for SMS (smsBlacklisted = true)',
            examples: [false],
          }),
        ),
        smtpBlacklistSender: Type.Optional(
          Type.Array(Type.String({ format: 'email' }), {
            description:
              'transactional email forbidden sender for contact. Use only for email Contact ( only available if updateEnabled = true )',
          }),
        ),
        updateEnabled: Type.Optional(
          Type.Boolean({
            description:
              'Facilitate to update the existing contact in the same request (updateEnabled = true)',
            examples: [false],
            default: false,
          }),
        ),
        forceMerge: Type.Optional(
          Type.Boolean({
            description:
              'When true, if the contact being created shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
            examples: [true],
            default: false,
          }),
        ),
        getId: Type.Optional(
          Type.Boolean({
            description:
              'When true, the response returns the `id` of the surviving contact after merge.',
            examples: [true],
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/contacts/attributes', (c) => { throw new Error('Not implemented') })
  .put(
    '/contacts/attributes/:attributeCategory/:attributeName',
    tbValidator(
      'param',
      Type.Object({
        attributeCategory: Type.Union([
          Type.Literal('category'),
          Type.Literal('calculated'),
          Type.Literal('global'),
          Type.Literal('normal'),
        ]),
        attributeName: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        enumeration: Type.Optional(
          Type.Array(
            Type.Object({
              label: Type.String({ description: 'Label of the value', examples: ['Men'] }),
              value: Type.Integer({ description: 'Id of the value', examples: [1] }),
            }),
            {
              description:
                'List of the values and labels that the attribute can take. **Use only if the attribute\'s category is "category"** None of the category options can exceed max 200 characters. For example, **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
            },
          ),
        ),
        multiCategoryOptions: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Use this option to add multiple-choice attributes options only if the attribute\'s category is "normal". **This option is specifically designed for updating multiple-choice attributes. None of the multicategory options can exceed max 200 characters.**. For example: **["USA","INDIA"]**\n',
          }),
        ),
        value: Type.Optional(
          Type.String({
            description:
              "Value of the attribute to update. **Use only if the attribute's category is 'calculated' or 'global'**\n",
            examples: ['COUNT[BLACKLISTED,BLACKLISTED,<,NOW()]'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/attributes/:attributeCategory/:attributeName',
    tbValidator(
      'param',
      Type.Object({
        attributeCategory: Type.Union([
          Type.Literal('normal'),
          Type.Literal('transactional'),
          Type.Literal('category'),
          Type.Literal('calculated'),
          Type.Literal('global'),
        ]),
        attributeName: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        enumeration: Type.Optional(
          Type.Array(
            Type.Object({
              label: Type.String({ description: 'Label of the value', examples: ['Women'] }),
              value: Type.Integer({ description: 'Id of the value', examples: [1] }),
            }),
            {
              description:
                'List of values and labels that the attribute can take. **Use only if the attribute\'s category is "category"**. None of the category options can exceed max 200 characters. For example: **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
            },
          ),
        ),
        isRecurring: Type.Optional(
          Type.Boolean({
            description:
              "Type of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
            examples: [true],
          }),
        ),
        multiCategoryOptions: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'List of options you want to add for multiple-choice attribute. **Use only if the attribute\'s category is "normal" and attribute\'s type is "multiple-choice". None of the multicategory options can exceed max 200 characters.** For example: **["USA","INDIA"]**\n',
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('text'),
              Type.Literal('date'),
              Type.Literal('float'),
              Type.Literal('boolean'),
              Type.Literal('id'),
              Type.Literal('category'),
              Type.Literal('multiple-choice'),
              Type.Literal('user'),
            ],
            {
              description:
                "Type of the attribute. **Use only if the attribute's category is 'normal', 'category' or 'transactional'** Type **user and multiple-choice** is only available if the category is **normal** attribute Type **id** is only available if the category is **transactional** attribute Type **category** is only available if the category is **category** attribute\n",
              examples: ['text'],
            },
          ),
        ),
        value: Type.Optional(
          Type.String({
            description:
              "Value of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
            examples: ['COUNT[BLACKLISTED,BLACKLISTED,<,NOW()]'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/attributes/:attributeCategory/:attributeName',
    tbValidator(
      'param',
      Type.Object({
        attributeCategory: Type.Union([
          Type.Literal('normal'),
          Type.Literal('transactional'),
          Type.Literal('category'),
          Type.Literal('calculated'),
          Type.Literal('global'),
        ]),
        attributeName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/attributes/:attributeType/:multipleChoiceAttribute/:multipleChoiceAttributeOption',
    tbValidator(
      'param',
      Type.Object({
        attributeType: Type.Literal('multiple-choice'),
        multipleChoiceAttribute: Type.String(),
        multipleChoiceAttributeOption: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/batch',
    tbValidator(
      'json',
      Type.Object({
        contacts: Type.Optional(
          Type.Array(
            Type.Object({
              attributes: Type.Optional(
                Type.Record(Type.String(), Type.Any(), {
                  description:
                    'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attribtes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger"}**. Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
                  examples: [{ EMAIL: 'newemail@domain.com', FNAME: 'Ellie', LNAME: 'Roger' }],
                }),
              ),
              email: Type.Optional(
                Type.String({
                  format: 'email',
                  description:
                    'Email address of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
                  examples: ['elly@example.com'],
                }),
              ),
              emailBlacklisted: Type.Optional(
                Type.Boolean({
                  description:
                    'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
                  examples: [false],
                }),
              ),
              ext_id: Type.Optional(
                Type.String({
                  description: 'Pass your own Id to update ext_id of a contact.',
                  examples: ['UpdateExternalId'],
                }),
              ),
              id: Type.Optional(
                Type.Integer({
                  description:
                    'id of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
                  examples: [31],
                }),
              ),
              listIds: Type.Optional(
                Type.Array(
                  Type.Integer({
                    description: 'Id of the list to add the contact to',
                    examples: [65],
                  }),
                  { description: 'Ids of the lists to add the contact to' },
                ),
              ),
              sms: Type.Optional(
                Type.String({
                  description:
                    'SMS of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
                  examples: ['+91xxxxxxxxxx'],
                }),
              ),
              smsBlacklisted: Type.Optional(
                Type.Boolean({
                  description:
                    'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
                  examples: [true],
                }),
              ),
              smtpBlacklistSender: Type.Optional(
                Type.Array(Type.String({ format: 'email' }), {
                  description:
                    'transactional email forbidden sender for contact. Use only for email Contact',
                }),
              ),
              unlinkListIds: Type.Optional(
                Type.Array(
                  Type.Integer({
                    description: 'Id of the list to remove the contact from',
                    examples: [36],
                  }),
                  { description: 'Ids of the lists to remove the contact from' },
                ),
              ),
            }),
            { description: 'List of contacts to be updated' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/doubleOptinConfirmation',
    tbValidator(
      'json',
      Type.Object({
        attributes: Type.Optional(
          Type.Record(
            Type.String(),
            Type.Union([Type.Number(), Type.String(), Type.Boolean(), Type.Array(Type.String())]),
            {
              description:
                "Pass the set of attributes and their values. **These attributes must be present in your Brevo account**. For eg. **{'FNAME':'Elly', 'LNAME':'Roger', 'COUNTRIES': ['India','China']}**\n",
              examples: [{ COUNTRIES: ['India', 'China'], FNAME: 'Elly', LNAME: 'Roger' }],
            },
          ),
        ),
        contactPixelTrackingConsent: Type.Optional(
          Type.Boolean({
            description:
              'Consent of the DOI recipient for open (pixel) and click tracking in the double opt-in confirmation email, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
            examples: [true],
          }),
        ),
        email: Type.String({
          format: 'email',
          description:
            'Email address where the confirmation email will be sent. This email address will be the identifier for all other contact attributes.',
          examples: ['elly@example.com'],
        }),
        excludeListIds: Type.Optional(
          Type.Array(Type.Integer({ description: 'Id of the list', examples: [36] }), {
            description: 'Lists under user account where contact should not be added',
          }),
        ),
        includeListIds: Type.Array(
          Type.Integer({ description: 'Id of the list', examples: [36] }),
          { description: 'Lists under user account where contact should be added' },
        ),
        redirectionUrl: Type.String({
          description:
            'URL of the web page that user will be redirected to after clicking on the double opt in URL. When editing your DOI template you can reference this URL by using the tag **{{ params.DOIurl }}**.\n',
          examples: ['http://requestb.in/173lyyx1'],
        }),
        templateId: Type.Integer({
          description: 'Id of the Double opt-in (DOI) template',
          examples: [2],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/export',
    tbValidator(
      'json',
      Type.Object({
        customContactFilter: Type.Object(
          {
            actionForContacts: Type.Optional(
              Type.Union(
                [
                  Type.Literal('allContacts'),
                  Type.Literal('subscribed'),
                  Type.Literal('unsubscribed'),
                  Type.Literal('unsubscribedPerList'),
                ],
                {
                  description:
                    '**Mandatory if neither actionForEmailCampaigns nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of the provided action, restricted to the contacts selected by the other filters below. * **allContacts** - Fetch all the selected contacts. * **subscribed & unsubscribed** - Fetch the subscribed / unsubscribed (blacklisted via any means) contacts among the selected contacts. * **unsubscribedPerList** - Fetch the contacts that are unsubscribed from the given listId only; this action requires listId.\n\nThe selection must be narrowed by at least one of **listId**, **segmentId**, **modifiedSince** or **createdSince**. Any of them can be combined with the action, so for example `unsubscribed` together with `modifiedSince` exports the contacts that are currently blocklisted and were modified after the given date-time, with no list or segment involved.\n',
                },
              ),
            ),
            actionForEmailCampaigns: Type.Optional(
              Type.Union(
                [
                  Type.Literal('openers'),
                  Type.Literal('nonOpeners'),
                  Type.Literal('clickers'),
                  Type.Literal('nonClickers'),
                  Type.Literal('unsubscribed'),
                  Type.Literal('hardBounces'),
                  Type.Literal('softBounces'),
                ],
                {
                  description:
                    '**Mandatory if neither actionForContacts nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of provided action applied on email campaigns. * **openers & nonOpeners** - emailCampaignId is mandatory. Fetch the list of readers / non-readers for a particular email campaign. * **clickers & nonClickers** - emailCampaignId is mandatory. Fetch the list of clickers / non-clickers for a particular email campaign. * **unsubscribed** - emailCampaignId is mandatory. Fetch the list of all unsubscribed (blacklisted via any means) contacts for a particular email campaign. * **hardBounces & softBounces** - emailCampaignId is optional. Fetch the list of hard bounces / soft bounces for a particular / all email campaign(s).\n',
                },
              ),
            ),
            actionForSmsCampaigns: Type.Optional(
              Type.Union(
                [
                  Type.Literal('hardBounces'),
                  Type.Literal('softBounces'),
                  Type.Literal('unsubscribed'),
                ],
                {
                  description:
                    '**Mandatory if neither actionForContacts nor actionForEmailCampaigns is passed.** This will export the contacts on the basis of provided action applied on sms campaigns. * **unsubscribed** - Fetch the list of all unsubscribed (blacklisted via any means) contacts for all / particular sms campaigns. * **hardBounces & softBounces** - Fetch the list of hard bounces / soft bounces for all / particular sms campaigns.\n',
                },
              ),
            ),
            createdSince: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts created after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset.\n',
                examples: ['2026-10-01T00:00:00.000Z'],
              }),
            ),
            emailCampaignId: Type.Optional(
              Type.Integer({
                description:
                  'Considered only if **actionForEmailCampaigns** is passed, ignored otherwise. **Mandatory if action is one of the following - openers, nonOpeners, clickers, nonClickers, unsubscribed.** The id of the email campaign for which the corresponding action shall be applied in the filter.\n',
                examples: [12],
              }),
            ),
            listId: Type.Optional(
              Type.Integer({
                description:
                  'ID of the list. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
                examples: [2],
              }),
            ),
            modifiedSince: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  "Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts modified after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset. Note that a contact's modification date changes on any update, not only on a subscription change.\n",
                examples: ['2026-10-01T00:00:00.000Z'],
              }),
            ),
            segmentId: Type.Optional(
              Type.Integer({
                description:
                  'ID of the segment. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
                examples: [2],
              }),
            ),
            smsCampaignId: Type.Optional(
              Type.Integer({
                description:
                  'Considered only if **actionForSmsCampaigns** is passed, ignored otherwise. The id of sms campaign for which the corresponding action shall be applied in the filter.\n',
                examples: [12],
              }),
            ),
          },
          { description: 'Set the filter for the contacts to be exported.\n' },
        ),
        disableNotification: Type.Optional(
          Type.Boolean({
            description:
              'To avoid generating the email notification upon contact export, pass **true**',
            examples: [false],
            default: false,
          }),
        ),
        exportAttributes: Type.Optional(
          Type.Array(Type.String({ examples: ['NAME'] }), {
            description:
              "List of all the attributes that you want to export. **These attributes must be present in your contact database. It is required if exportMandatoryAttributes is set false. ** For example: **['fname', 'lname', 'email']**\n",
          }),
        ),
        exportMandatoryAttributes: Type.Optional(
          Type.Boolean({
            description: 'To export mandatory attributes like EMAIL, ADDED_TIME, MODIFIED_TIME',
            examples: [false],
            default: true,
          }),
        ),
        exportMetadata: Type.Optional(
          Type.Array(Type.String({ examples: ['_listIds'] }), {
            description: 'Export metadata of contacts such as _listIds, ADDED_TIME, MODIFIED_TIME.',
          }),
        ),
        exportDateInUTC: Type.Optional(
          Type.Boolean({
            description:
              'Specifies whether the date fields createdAt, modifiedAt in the exported data should be returned in UTC format.',
            examples: [true],
            default: false,
          }),
        ),
        exportSubscriptionStatus: Type.Optional(
          Type.Array(Type.String({ examples: ['email_marketing'] }), {
            description:
              'Export subscription status of contacts for email & sms marketting. Pass email_marketing to obtain the marketing email subscription status & sms_marketing to retrieve the marketing SMS status of the contact.',
          }),
        ),
        notifyUrl: Type.Optional(
          Type.String({
            description:
              'Webhook that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
            examples: ['http://requestb.in/173lyyx1'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/folders',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/contacts/folders', tbValidator('json', CreateUpdateFolderSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/contacts/folders/:folderId',
    tbValidator(
      'param',
      Type.Object({
        folderId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/folders/:folderId',
    tbValidator(
      'param',
      Type.Object({
        folderId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CreateUpdateFolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/folders/:folderId',
    tbValidator(
      'param',
      Type.Object({
        folderId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/folders/:folderId/lists',
    tbValidator(
      'param',
      Type.Object({
        folderId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/import',
    tbValidator(
      'json',
      Type.Object({
        disableNotification: Type.Optional(
          Type.Boolean({
            description: 'To disable email notification',
            examples: [false],
            default: false,
          }),
        ),
        emailBlacklist: Type.Optional(
          Type.Boolean({
            description: 'To blacklist all the contacts for email',
            examples: [false],
            default: false,
          }),
        ),
        emptyContactsAttributes: Type.Optional(
          Type.Boolean({
            description:
              'To facilitate the choice to erase any attribute of the existing contacts with empty value. emptyContactsAttributes = true means the empty fields in your import will erase any attribute that currently contain data in Brevo, & emptyContactsAttributes = false means the empty fields will not affect your existing data ( **only available if `updateExistingContacts` set to true **)\n',
            examples: [true],
            default: false,
          }),
        ),
        fileBody: Type.Optional(
          Type.String({
            description:
              '**Mandatory if fileUrl and jsonBody is not defined.** CSV content to be imported. Use semicolon to separate multiple attributes. **Maximum allowed file body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of file body size while parsing. Please use fileUrl instead to import bigger files.\n',
            examples: [
              'NAME;SURNAME;EMAIL\nSmith;John;john.smith@example.com\nRoger;Ellie;ellie36@example.com',
            ],
          }),
        ),
        fileUrl: Type.Optional(
          Type.String({
            description:
              '**Mandatory if fileBody and jsonBody is not defined.** URL of the file to be imported (**no local file**). Possible file formats: #### .txt, .csv, .json\n',
            examples: ['https://importfile.domain.com'],
          }),
        ),
        jsonBody: Type.Optional(
          Type.Array(
            Type.Object(
              {
                attributes: Type.Optional(
                  Type.Any({ description: 'List of attributes to be imported' }),
                ),
                email: Type.Optional(Type.String()),
              },
              {
                examples: [
                  {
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
                ],
              },
            ),
            {
              description:
                '**Mandatory if fileUrl and fileBody is not defined.** JSON content to be imported. **Maximum allowed json body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of json body size while parsing. Please use fileUrl instead to import bigger files.\n',
            },
          ),
        ),
        listIds: Type.Optional(
          Type.Array(
            Type.Integer({
              description: 'List Id in which the contacts shall be imported',
              examples: [76],
            }),
            {
              description:
                '**Mandatory if newList is not defined.** Ids of the lists in which the contacts shall be imported. For example, **[2, 4, 7]**.\n',
            },
          ),
        ),
        consentGroupIds: Type.Optional(
          Type.Array(Type.Integer({ description: 'Consent group Id', examples: [1] }), {
            description:
              '**Optional.** Ids of the consent groups to which all imported contacts will be added. Requires consent groups to be enabled for the organisation. For example, **[1, 3]**.\n',
          }),
        ),
        newList: Type.Optional(
          Type.Object(
            {
              folderId: Type.Optional(
                Type.Integer({
                  description:
                    'Id of the folder where this new list shall be created. **Mandatory if listName is not empty**\n',
                  examples: [2],
                }),
              ),
              listName: Type.Optional(
                Type.String({
                  description:
                    'List with listName will be created first and users will be imported in it. **Mandatory if listIds is empty**.\n',
                  examples: ['ContactImport - 2017-05'],
                }),
              ),
            },
            {
              description:
                'To create a new list and import the contacts into it, pass the listName and an optional folderId.',
            },
          ),
        ),
        notifyUrl: Type.Optional(
          Type.String({
            description:
              'URL that will be called once the import process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
            examples: ['http://requestb.in/173lyyx1'],
          }),
        ),
        smsBlacklist: Type.Optional(
          Type.Boolean({
            description: 'To blacklist all the contacts for sms',
            examples: [false],
            default: false,
          }),
        ),
        updateExistingContacts: Type.Optional(
          Type.Boolean({
            description: 'To facilitate the choice to update the existing contacts',
            examples: [true],
            default: true,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/lists',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/lists',
    tbValidator(
      'json',
      Type.Object({
        folderId: Type.Integer({
          description: 'Id of the parent folder in which this list is to be created',
          examples: [2],
        }),
        name: Type.String({ description: 'Name of the list', examples: ['Magento Customer - ES'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/lists/:listId',
    tbValidator(
      'param',
      Type.Object({
        listId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/lists/:listId',
    tbValidator(
      'param',
      Type.Object({
        listId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        folderId: Type.Optional(
          Type.Integer({
            description:
              'Id of the folder in which the list is to be moved. Either of the two parameters (name, folderId) can be updated at a time.',
            examples: [2],
          }),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'Name of the list. Either of the two parameters (name, folderId) can be updated at a time.',
            examples: ['Magento Customer - ES'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/lists/:listId',
    tbValidator(
      'param',
      Type.Object({
        listId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/lists/:listId/contacts',
    tbValidator(
      'param',
      Type.Object({
        listId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        modifiedSince: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/lists/:listId/contacts/add',
    tbValidator(
      'param',
      Type.Object({
        listId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          emails: Type.Optional(
            Type.Array(
              Type.String({
                format: 'email',
                description: 'Email to add to a list',
                examples: ['john.smith@contact.com'],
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
        Type.Object({
          ids: Type.Optional(
            Type.Array(Type.Integer({ description: 'ID to add to a list', examples: [10] }), {
              minItems: 1,
              maxItems: 150,
              description:
                'IDs to add to a list. You can pass a **maximum of 150 IDs** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
            }),
          ),
        }),
        Type.Object({
          extIds: Type.Optional(
            Type.Array(
              Type.String({ description: 'EXT_ID to add to a list', examples: ['ext132'] }),
              {
                minItems: 1,
                maxItems: 150,
                description:
                  'EXT_ID attributes to add to a list. You can pass a **maximum of 150 EXT_ID attributes** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
              },
            ),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/lists/:listId/contacts/remove',
    tbValidator(
      'param',
      Type.Object({
        listId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          emails: Type.Optional(
            Type.Array(
              Type.String({
                format: 'email',
                description: 'Email to remove from a list',
                examples: ['john.smith@contact.com'],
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
        Type.Object({
          ids: Type.Optional(
            Type.Array(Type.Integer({ description: 'ID to remove from a list', examples: [10] }), {
              minItems: 1,
              maxItems: 150,
              description:
                "**Required if 'all' is false and 'emails', 'extIds' are empty.** IDs to remove from a list. You can pass a **maximum of 150 IDs** for removal in one request.\n",
            }),
          ),
        }),
        Type.Object({
          all: Type.Optional(
            Type.Boolean({
              description:
                "**Required if 'emails', 'extIds' and 'ids' are empty.** Remove all existing contacts from a list. A process will be created in this scenario. You can fetch the process details to know about the progress\n",
              examples: [true],
            }),
          ),
        }),
        Type.Object({
          extIds: Type.Optional(
            Type.Array(
              Type.String({ description: 'EXT_ID to remove from a list', examples: ['ext132'] }),
              {
                minItems: 1,
                maxItems: 150,
                description:
                  "**Required if 'all' is false, 'ids' and 'emails' are empty.** EXT_ID attributes to remove from a list. You can pass a **maximum of 150 EXT_ID attributes** for removal in one request.\n",
              },
            ),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/segments',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/consent-groups',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(Type.String()),
        signupMode: Type.Optional(Type.Union([Type.Literal('manual'), Type.Literal('automatic')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/contacts/consent-groups', tbValidator('json', CreateConsentGroupRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/contacts/consent-groups/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/consent-groups/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', UpdateConsentGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/consent-groups/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:identifier',
    tbValidator(
      'param',
      Type.Object({
        identifier: Type.Union([
          Type.String(),
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        identifierType: Type.Optional(
          Type.Union([
            Type.Literal('email_id'),
            Type.Literal('phone_id'),
            Type.Literal('contact_id'),
            Type.Literal('ext_id'),
            Type.Literal('whatsapp_id'),
            Type.Literal('landline_number_id'),
          ]),
        ),
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/:identifier',
    tbValidator(
      'param',
      Type.Object({
        identifier: Type.Union([
          Type.String(),
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        identifierType: Type.Optional(
          Type.Union([
            Type.Literal('email_id'),
            Type.Literal('contact_id'),
            Type.Literal('ext_id'),
            Type.Literal('phone_id'),
            Type.Literal('whatsapp_id'),
            Type.Literal('landline_number_id'),
          ]),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        attributes: Type.Optional(
          Type.Record(
            Type.String(),
            Type.Union([Type.Number(), Type.String(), Type.Boolean(), Type.Array(Type.String())]),
            {
              description:
                'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attributes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger", "COUNTRIES":["India","China"]}**. The attribute\'s parameter should be passed in capital letter while updating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored .Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
              examples: [
                {
                  COUNTRIES: ['India', 'China'],
                  EMAIL: 'newemail@domain.com',
                  FNAME: 'Ellie',
                  LNAME: 'Roger',
                },
              ],
            },
          ),
        ),
        emailBlacklisted: Type.Optional(
          Type.Boolean({
            description:
              'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
            examples: [false],
          }),
        ),
        ext_id: Type.Optional(
          Type.String({
            description: 'Pass your own Id to update ext_id of a contact.',
            examples: ['updateExternalId'],
          }),
        ),
        listIds: Type.Optional(
          Type.Array(
            Type.Integer({ description: 'Id of the list to add the contact to', examples: [65] }),
            { description: 'Ids of the lists to add the contact to' },
          ),
        ),
        smsBlacklisted: Type.Optional(
          Type.Boolean({
            description:
              'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
            examples: [true],
          }),
        ),
        smtpBlacklistSender: Type.Optional(
          Type.Array(Type.String({ format: 'email' }), {
            description:
              'transactional email forbidden sender for contact. Use only for email Contact',
          }),
        ),
        unlinkListIds: Type.Optional(
          Type.Array(
            Type.Integer({
              description: 'Id of the list to remove the contact from',
              examples: [36],
            }),
            { description: 'Ids of the lists to remove the contact from' },
          ),
        ),
        forceMerge: Type.Optional(
          Type.Boolean({
            description:
              'When true, if the contact being updated shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
            examples: [true],
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:identifier',
    tbValidator(
      'param',
      Type.Object({
        identifier: Type.Union([
          Type.String(),
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        identifierType: Type.Optional(
          Type.Union([
            Type.Literal('email_id'),
            Type.Literal('contact_id'),
            Type.Literal('ext_id'),
            Type.Literal('phone_id'),
            Type.Literal('whatsapp_id'),
            Type.Literal('landline_number_id'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:identifier/campaignStats',
    tbValidator(
      'param',
      Type.Object({
        identifier: Type.Union([
          Type.String(),
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
