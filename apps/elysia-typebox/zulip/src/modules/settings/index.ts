import { Elysia } from 'elysia'
import {
  IgnoredParametersBaseSchema,
  IgnoredParametersSuccessSchema,
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    IgnoredParametersBase: IgnoredParametersBaseSchema,
    IgnoredParametersSuccess: IgnoredParametersSuccessSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
  })
  .patch('/settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: SettingsModel.updateSettingsBody,
    response: { 200: SettingsModel.updateSettingsResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Update settings',
      description:
        'This endpoint is used to edit the current user\'s settings.\n\nWhen invoked by a realm admin, it supports bulk updates to\nsettings for specified users or members of user groups using\nthe `target_users` parameter.\n\n**Changes**: Removed `dense_mode` setting in Zulip 10.0 (feature level 364)\nas we now have `web_font_size_px` and `web_line_height_percent`\nsettings for more control.\n\nPrior to Zulip 5.0 (feature level 80), this endpoint only\nsupported the `full_name`, `email`, `old_password`, and\n`new_password` parameters. Notification settings were\nmanaged by `PATCH /settings/notifications`, and all other\nsettings by `PATCH /settings/display`.\n\nThe feature level 80 migration to merge these endpoints did not\nchange how request parameters are encoded. However, it did change\nthe handling of any invalid parameters present in a request\n(see feature level 78 change below).\n\nAs of feature level 80, the `PATCH /settings/display` and\n`PATCH /settings/notifications` endpoints are deprecated aliases\nfor this endpoint for backwards-compatibility, and will be removed\nonce clients have migrated to use this endpoint.\n\nPrior to Zulip 5.0 (feature level 78), this endpoint indicated\nwhich parameters it had processed by including in the response\nobject `"key": value` entries for values successfully changed by\nthe request. That was replaced by the more ergonomic\n[`ignored_parameters_unsupported`][ignored-parameters] array.\n\nThe `PATCH /settings/notifications` and `PATCH /settings/display`\nendpoints also had this behavior of indicating processed parameters\nbefore they became aliases of this endpoint in Zulip 5.0 (see\nfeature level 80 change above).\n\nBefore feature level 78, request parameters that were not supported\n(or were unchanged) were silently ignored.\n\n[ignored-parameters]: /api/rest-error-handling#ignored-parameters\n',
      operationId: 'update-settings',
    },
  })
