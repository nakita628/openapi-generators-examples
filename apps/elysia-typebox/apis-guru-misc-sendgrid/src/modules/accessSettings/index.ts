import { Elysia } from 'elysia'
import { GlobalErrorResponseSchemaSchema, IpAccessResponseSchema } from '../../components/schemas'
import { AccessSettingsModel } from './model'

export const accessSettings = new Elysia()
  .model({
    GlobalErrorResponseSchema: GlobalErrorResponseSchemaSchema,
    IpAccessResponse: IpAccessResponseSchema,
  })
  .get('/access_settings/activity', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AccessSettingsModel.GETAccessSettingsActivityQuery,
    headers: AccessSettingsModel.GETAccessSettingsActivityHeaders,
    response: {
      200: AccessSettingsModel.GETAccessSettingsActivityResponse200,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: AccessSettingsModel.GETAccessSettingsActivityResponse500,
    },
    detail: {
      tags: ['IP Access Management'],
      summary: 'Retrieve all recent access attempts',
      description:
        '**This endpoint allows you to retrieve a list of all of the IP addresses that recently attempted to access your account either through the User Interface or the API.**',
      operationId: 'GET_access_settings-activity',
      security: [{ Authorization: [] }],
    },
  })
  .get('/access_settings/whitelist', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AccessSettingsModel.GETAccessSettingsWhitelistHeaders,
    response: {
      200: 'IpAccessResponse',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: AccessSettingsModel.GETAccessSettingsWhitelistResponse500,
    },
    detail: {
      tags: ['IP Access Management'],
      summary: 'Retrieve a list of currently allowed IPs',
      description:
        '**This endpoint allows you to retrieve a list of IP addresses that are currently allowed to access your account.**\n\nEach IP address returned to you will have `created_at` and `updated_at` dates. Each IP will also be associated with an `id` that can be used to remove the address from your allow list.',
      operationId: 'GET_access_settings-whitelist',
      security: [{ Authorization: [] }],
    },
  })
  .post('/access_settings/whitelist', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AccessSettingsModel.POSTAccessSettingsWhitelistHeaders,
    body: AccessSettingsModel.POSTAccessSettingsWhitelistBody,
    response: {
      201: 'IpAccessResponse',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: AccessSettingsModel.POSTAccessSettingsWhitelistResponse500,
    },
    detail: {
      tags: ['IP Access Management'],
      summary: 'Add one or more IPs to the allow list',
      description:
        '**This endpoint allows you to add one or more allowed IP addresses.**\n\nTo allow one or more IP addresses, pass them to this endpoint in an array. Once an IP address is added to your allow list, it will be assigned an `id` that can be used to remove the address. You can retrieve the ID associated with an IP using the "Retrieve a list of currently allowed IPs" endpoint.',
      operationId: 'POST_access_settings-whitelist',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/access_settings/whitelist', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AccessSettingsModel.DELETEAccessSettingsWhitelistHeaders,
    body: AccessSettingsModel.DELETEAccessSettingsWhitelistBody,
    response: {
      204: AccessSettingsModel.DELETEAccessSettingsWhitelistResponse204,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: AccessSettingsModel.DELETEAccessSettingsWhitelistResponse500,
    },
    detail: {
      tags: ['IP Access Management'],
      summary: 'Remove one or more IPs from the allow list',
      description:
        '**This endpoint allows you to remove one or more IP addresses from your list of allowed addresses.**\n\nTo remove one or more IP addresses, pass this endpoint an array containing the ID(s) associated with the IP(s) you intend to remove. You can retrieve the IDs associated with your allowed IP addresses using the "Retrieve a list of currently allowed IPs" endpoint.\n\nIt is possible to remove your own IP address, which will block access to your account. You will need to submit a [support ticket](https://sendgrid.com/docs/ui/account-and-settings/support/) if this happens. For this reason, it is important to double check that you are removing only the IPs you intend to remove when using this endpoint.',
      operationId: 'DELETE_access_settings-whitelist',
      security: [{ Authorization: [] }],
    },
  })
  .get('/access_settings/whitelist/:rule_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccessSettingsModel.GETAccessSettingsWhitelistRuleIdParams,
    headers: AccessSettingsModel.GETAccessSettingsWhitelistRuleIdHeaders,
    response: { 200: 'IpAccessResponse' },
    detail: {
      tags: ['IP Access Management'],
      summary: 'Retrieve a specific allowed IP',
      description:
        '**This endpoint allows you to retreive a specific IP address that has been allowed to access your account.**\n\nYou must include the ID for the specific IP address you want to retrieve in your call. You can retrieve the IDs associated with your allowed IP addresses using the "Retrieve a  list of currently allowed IPs" endpoint.',
      operationId: 'GET_access_settings-whitelist-rule_id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/access_settings/whitelist/:rule_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccessSettingsModel.DELETEAccessSettingsWhitelistRuleIdParams,
    headers: AccessSettingsModel.DELETEAccessSettingsWhitelistRuleIdHeaders,
    response: { 204: AccessSettingsModel.DELETEAccessSettingsWhitelistRuleIdResponse204 },
    detail: {
      tags: ['IP Access Management'],
      summary: 'Remove a specific IP from the allowed list',
      description:
        '**This endpoint allows you to remove a specific IP address from your list of allowed addresses.**\n\nWhen removing a specific IP address from your list, you must include the ID in your call.  You can retrieve the IDs associated with your allowed IP addresses using the "Retrieve a list of currently allowed IPs" endpoint.',
      operationId: 'DELETE_access_settings-whitelist-rule_id',
      security: [{ Authorization: [] }],
    },
  })
