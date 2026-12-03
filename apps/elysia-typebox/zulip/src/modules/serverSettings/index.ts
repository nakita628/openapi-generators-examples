import { Elysia } from 'elysia'
import {
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { ServerSettingsModel } from './model'

export const serverSettings = new Elysia()
  .model({
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .get('/server_settings', () => { throw new Error('Not implemented') }, {
    response: { 200: ServerSettingsModel.getServerSettingsResponse200 },
    detail: {
      tags: ['server_and_organizations'],
      summary: 'Get server settings',
      description:
        "Fetch global settings for a Zulip server.\n\n**Note:** this endpoint does not require any authentication at all, and you can use it to check:\n\n- If this is a Zulip server, and if so, what version of Zulip it's running.\n- What a Zulip client (e.g. a mobile app or\n  [zulip-terminal](https://github.com/zulip/zulip-terminal/)) needs to\n  know in order to display a login prompt for the server (e.g. what\n  authentication methods are available).\n",
      operationId: 'get-server-settings',
    },
  })
