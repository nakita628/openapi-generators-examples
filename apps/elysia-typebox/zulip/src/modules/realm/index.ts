import { Elysia } from 'elysia'
import {
  CodedErrorSchema,
  CodedErrorBaseSchema,
  CustomProfileFieldSchema,
  CustomProfileFieldDataSchemaSchema,
  IgnoredParametersBaseSchema,
  IgnoredParametersSuccessSchema,
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
  LegacyPresenceFormatSchema,
  RealmDomainSchema,
  RealmEmojiSchema,
} from '../../components/schemas'
import { RealmModel } from './model'

export const realm = new Elysia()
  .model({
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    CustomProfileField: CustomProfileFieldSchema,
    CustomProfileFieldDataSchema: CustomProfileFieldDataSchemaSchema,
    IgnoredParametersBase: IgnoredParametersBaseSchema,
    IgnoredParametersSuccess: IgnoredParametersSuccessSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
    LegacyPresenceFormat: LegacyPresenceFormatSchema,
    RealmDomain: RealmDomainSchema,
    RealmEmoji: RealmEmojiSchema,
  })
  .post('/realm/emoji/:emoji_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RealmModel.uploadCustomEmojiParams,
    body: RealmModel.uploadCustomEmojiBody,
    response: { 200: 'JsonSuccess' },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Upload custom emoji',
      description:
        "This endpoint is used to upload a custom emoji for use in the user's\norganization. Access to this endpoint depends on the\n[organization's configuration](https://zulip.com/help/custom-emoji#change-who-can-add-custom-emoji).\n",
      operationId: 'upload-custom-emoji',
    },
  })
  .delete('/realm/emoji/:emoji_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: RealmModel.deactivateCustomEmojiParams,
    response: { 200: 'JsonSuccess', 404: RealmModel.deactivateCustomEmojiResponse404 },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Deactivate custom emoji',
      description:
        "[Deactivate a custom emoji](/help/custom-emoji#deactivate-custom-emoji) from\nthe user's organization.\n\nUsers can only deactivate custom emoji that they added themselves except for\norganization administrators, who can deactivate any custom emoji.\n\nNote that deactivated emoji will still be visible in old messages, reactions,\nuser statuses and channel descriptions.\n\n**Changes**: Before Zulip 8.0 (feature level 190), this endpoint returned an\nHTTP status code of 400 when the emoji did not exist, instead of 404.\n",
      operationId: 'deactivate-custom-emoji',
    },
  })
  .get('/realm/emoji', () => { throw new Error('Not implemented') }, {
    response: { 200: RealmModel.getCustomEmojiResponse200 },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Get all custom emoji',
      description: "Get all the custom emoji in the user's organization.\n",
      operationId: 'get-custom-emoji',
    },
  })
  .get('/realm/presence', () => { throw new Error('Not implemented') }, {
    response: { 200: RealmModel.getPresenceResponse200 },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Get presence of all users',
      description:
        'Get the presence information of all the users in an organization.\n\nIf the `CAN_ACCESS_ALL_USERS_GROUP_LIMITS_PRESENCE` server-level\nsetting is set to `true`, presence information of only accessible\nusers are returned.\n\nComplete Zulip apps are recommended to fetch presence\ninformation when they post their own state using the [`POST\n/presence`](/api/update-presence) API endpoint.\n',
      operationId: 'get-presence',
    },
  })
  .get('/realm/domains', () => { throw new Error('Not implemented') }, {
    response: { 200: RealmModel.getRealmDomainsResponse200 },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Get allowed domains',
      description:
        'Get the set of allowed domains configured in the organization for user\naccount email addresses.\n\nAs each Zulip user account is associated with an email address, organization\nowners can [restrict new account creation (and email\nchanges)](/help/restrict-account-creation) to email addresses with these\ndomains.\n',
      operationId: 'get-realm-domains',
    },
  })
  .post('/realm/domains', ({ body }) => { throw new Error('Not implemented') }, {
    body: RealmModel.addRealmDomainBody,
    response: { 200: RealmModel.addRealmDomainResponse200 },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Add an allowed domain',
      description:
        'Add a domain to the set of allowed domains configured in the organization\nfor [user account email addresses](/help/restrict-account-creation).\n\n**Changes**: Prior to Zulip 6.0 (feature level 143), organization\nadministrators who were not owners could access this endpoint.\n',
      operationId: 'add-realm-domain',
    },
  })
  .delete('/realm/domains/:domain', ({ params }) => { throw new Error('Not implemented') }, {
    params: RealmModel.deleteRealmDomainParams,
    response: { 200: 'JsonSuccess' },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Remove an allowed domain',
      description:
        'Remove the specified domain from the set of allowed domains configured in\nthe organization for [user account email addresses](/help/restrict-account-creation).\n\n**Changes**: Prior to Zulip 6.0 (feature level 143), organization\nadministrators who were not owners could access this endpoint.\n',
      operationId: 'delete-realm-domain',
    },
  })
  .patch('/realm/domains/:domain', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RealmModel.patchRealmDomainParams,
    body: RealmModel.patchRealmDomainBody,
    response: { 200: 'JsonSuccess' },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Update an allowed domain',
      description:
        'Update whether subdomains are allowed in [user account email\naddresses](/help/restrict-account-creation) for the specified domain.\n\n**Changes**: Prior to Zulip 6.0 (feature level 143), organization\nadministrators who were not owners could access this endpoint.\n',
      operationId: 'patch-realm-domain',
    },
  })
  .post('/realm/deactivate', ({ body }) => { throw new Error('Not implemented') }, {
    body: RealmModel.deactivateRealmBody,
    response: { 200: 'JsonSuccess', 400: RealmModel.deactivateRealmResponse400 },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Deactivate an organization',
      description:
        '[Deactivate an organization](/help/deactivate-your-organization) on the\nZulip server. Deactivating an organization immediately logs out all of\nits users and prevents them from logging in again.\n\nA deactivated organization can be reactivated via a [management\ncommand](https://zulip.readthedocs.io/en/latest/production/management-commands.html),\nunless its data has been permanently deleted (see the\n[`deletion_delay_days` parameter](/api/deactivate-realm#parameter-deletion_delay_days)\nbelow).\n\nThis endpoint is primarily useful for Zulip servers that host\n[multiple organizations](https://zulip.readthedocs.io/en/latest/production/multiple-organizations.html).\n',
      operationId: 'deactivate-realm',
    },
  })
  .get('/realm/profile_fields', () => { throw new Error('Not implemented') }, {
    response: { 200: RealmModel.getCustomProfileFieldsResponse200 },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Get all custom profile fields',
      description:
        "Get all the [custom profile fields](/help/custom-profile-fields)\nconfigured for the user's organization.\n",
      operationId: 'get-custom-profile-fields',
    },
  })
  .post('/realm/profile_fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: RealmModel.createCustomProfileFieldBody,
    response: { 200: RealmModel.createCustomProfileFieldResponse200 },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Create a custom profile field',
      description:
        "[Create a custom profile field](/help/custom-profile-fields#add-a-custom-profile-field) in the user's organization.\n",
      operationId: 'create-custom-profile-field',
    },
  })
  .patch('/realm/profile_fields', ({ body }) => { throw new Error('Not implemented') }, {
    body: RealmModel.reorderCustomProfileFieldsBody,
    response: { 200: 'JsonSuccess' },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Reorder custom profile fields',
      description:
        "Reorder the custom profile fields in the user's organization.\n\nCustom profile fields are displayed in Zulip UI widgets in order; this\nendpoint allows administrative settings UI to change the field ordering.\n\nThis endpoint is used to implement the dragging feature described in the\n[custom profile fields documentation](/help/custom-profile-fields).\n",
      operationId: 'reorder-custom-profile-fields',
    },
  })
  .delete('/realm/profile_fields/:field_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RealmModel.deleteCustomProfileFieldParams,
    response: { 200: 'JsonSuccess', 400: RealmModel.deleteCustomProfileFieldResponse400 },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Delete a custom profile field',
      description:
        "Delete a [custom profile field](/help/custom-profile-fields) in\nthe user's organization.\n\nThis will also permanently delete any value configured for the\ncustom profile field from every user profile in the database.\nTherefore, it's recommended that clients warn the active user of\nthe related data removal before submitting the request, e.g.,\nnotify them of how many users will have their profile data\ndeleted as a result of deleting the custom profile field.\n",
      operationId: 'delete-custom-profile-field',
    },
  })
  .patch('/realm/profile_fields/:field_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RealmModel.updateCustomProfileFieldParams,
    body: RealmModel.updateCustomProfileFieldBody,
    response: { 200: 'JsonSuccess', 400: RealmModel.updateCustomProfileFieldResponse400 },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Update a custom profile field',
      description:
        "Update the configuration of a\n[custom profile field](/help/custom-profile-fields) in the user's\norganization.\n\nThe [type](/api/create-custom-profile-field#parameter-field_type)\nof a custom profile field cannot be changed.\n\nAt most, 2 custom profile fields can have\n[`display_in_profile_summary`](/api/update-custom-profile-field#parameter-display_in_profile_summary)\nset to `true` in an organization.\n\nFor custom profile fields with type 7 (External account) that use\none of Zulip's configured default external account providers\n(e.g., GitHub, LinkedIn, etc.), the field's\n[`name`](/api/update-custom-profile-field#parameter-name),\n[`hint`](/api/update-custom-profile-field#parameter-hint), and\n[`field_data`](/api/update-custom-profile-field#parameter-field_data)\ncannot be changed, and attempting to do so will return an error.\n\n**Changes**: Before Zulip 9.0 (feature level 252), the `name`,\n`hint`, `field_data`, `required` and `display_in_profile_summary`\nparameters were all required in every request, even when their\nvalues were unchanged.\n",
      operationId: 'update-custom-profile-field',
    },
  })
  .patch('/realm/user_settings_defaults', ({ body }) => { throw new Error('Not implemented') }, {
    body: RealmModel.updateRealmUserSettingsDefaultsBody,
    response: { 200: RealmModel.updateRealmUserSettingsDefaultsResponse200 },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Update realm-level defaults of user settings',
      description:
        "Change the [default values of settings][new-user-defaults] for new users\njoining the organization. Essentially all\n[personal preference settings](/api/update-settings) are supported.\n\nThis feature can be invaluable for customizing Zulip's default\nsettings for notifications or UI to be appropriate for how the\norganization is using Zulip. (Note that this only supports\npersonal preference settings, like when to send push\nnotifications or what emoji set to use, not profile or\nidentity settings that naturally should be different for each user).\n\nNote that this endpoint cannot, at present, be used to modify\nsettings for existing users in any way.\n\n**Changes**: Removed `dense_mode` setting in Zulip 10.0 (feature level 364)\nas we now have `web_font_size_px` and `web_line_height_percent`\nsettings for more control.\n\nNew in Zulip 5.0 (feature level 96). If any parameters sent in the\nrequest are not supported by this endpoint, an\n[`ignored_parameters_unsupported`][ignored-parameters] array will\nbe returned in the JSON success response.\n\n[new-user-defaults]: /help/configure-default-new-user-settings\n[ignored-parameters]: /api/rest-error-handling#ignored-parameters\n",
      operationId: 'update-realm-user-settings-defaults',
    },
  })
  .get('/realm/linkifiers', () => { throw new Error('Not implemented') }, {
    response: { 200: RealmModel.getLinkifiersResponse200 },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Get linkifiers',
      description:
        "List all of an organization's configured\n[linkifiers](/help/add-a-custom-linkifier), regular\nexpression patterns that are automatically linkified when they appear\nin messages and topics.\n\n**Changes**: New in Zulip 4.0 (feature level 54). On older versions,\na similar `GET /realm/filters` endpoint was available with each entry in\na `[pattern, url_format, id]` tuple format.\n",
      operationId: 'get-linkifiers',
    },
  })
  .patch('/realm/linkifiers', ({ body }) => { throw new Error('Not implemented') }, {
    body: RealmModel.reorderLinkifiersBody,
    response: { 200: 'JsonSuccess' },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Reorder linkifiers',
      description:
        "Change the order that the regular expression patterns in the organization's\n[linkifiers](/help/add-a-custom-linkifier) are matched in messages and topics.\nUseful when defining linkifiers with overlapping patterns.\n\n**Changes**: New in Zulip 8.0 (feature level 202). Before this feature level,\nlinkifiers were always processed in order by ID, which meant users would\nneed to delete and recreate them to reorder the list of linkifiers.\n",
      operationId: 'reorder-linkifiers',
    },
  })
  .post('/realm/filters', ({ body }) => { throw new Error('Not implemented') }, {
    body: RealmModel.addLinkifierBody,
    response: { 200: RealmModel.addLinkifierResponse200 },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Add a linkifier',
      description:
        'Configure [linkifiers](/help/add-a-custom-linkifier),\nregular expression patterns that are automatically linkified when they\nappear in messages and topics.\n',
      operationId: 'add-linkifier',
    },
  })
  .delete('/realm/filters/:filter_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RealmModel.removeLinkifierParams,
    response: { 200: 'JsonSuccess' },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Remove a linkifier',
      description:
        'Remove [linkifiers](/help/add-a-custom-linkifier), regular\nexpression patterns that are automatically linkified when they appear\nin messages and topics.\n',
      operationId: 'remove-linkifier',
    },
  })
  .patch('/realm/filters/:filter_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RealmModel.updateLinkifierParams,
    body: RealmModel.updateLinkifierBody,
    response: { 200: 'JsonSuccess' },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Update a linkifier',
      description:
        'Update a [linkifier](/help/add-a-custom-linkifier), regular\nexpression patterns that are automatically linkified when they appear\nin messages and topics.\n\n**Changes**: New in Zulip 4.0 (feature level 57).\n',
      operationId: 'update-linkifier',
    },
  })
  .post('/realm/playgrounds', ({ body }) => { throw new Error('Not implemented') }, {
    body: RealmModel.addCodePlaygroundBody,
    response: { 200: RealmModel.addCodePlaygroundResponse200 },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Add a code playground',
      description:
        'Configure [code playgrounds](/help/code-blocks#code-playgrounds) for the organization.\n\n**Changes**: New in Zulip 4.0 (feature level 49). A parameter encoding bug was\nfixed in Zulip 4.0 (feature level 57).\n',
      operationId: 'add-code-playground',
    },
  })
  .delete('/realm/playgrounds/:playground_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RealmModel.removeCodePlaygroundParams,
    response: { 200: 'JsonSuccess' },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Remove a code playground',
      description:
        'Remove a [code playground](/help/code-blocks#code-playgrounds) previously\nconfigured for an organization.\n\n**Changes**: New in Zulip 4.0 (feature level 49).\n',
      operationId: 'remove-code-playground',
    },
  })
  .post('/realm/test_welcome_bot_custom_message', ({ body }) => { throw new Error('Not implemented') }, {
    body: RealmModel.testWelcomeBotCustomMessageBody,
    response: { 200: RealmModel.testWelcomeBotCustomMessageResponse200 },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Test welcome bot custom message',
      description:
        'Sends a test Welcome Bot custom message to the acting administrator.\nThis allows administrators to preview how the custom welcome message will\nappear when received by new users upon joining the organization.\n\n**Changes**: New in Zulip 11.0 (feature level 416).\n',
      operationId: 'test-welcome-bot-custom-message',
    },
  })
