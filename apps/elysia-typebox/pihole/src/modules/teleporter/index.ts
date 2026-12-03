import { Elysia, t } from 'elysia'
import { TeleporterModel } from './model'

export const teleporter = new Elysia()
  .get('/teleporter', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      401: TeleporterModel.get_teleporterResponse401,
      403: TeleporterModel.get_teleporterResponse403,
    },
    detail: {
      tags: ['Pi-hole configuration'],
      summary: 'Export Pi-hole settings',
      description:
        "Request an archived copy of your Pi-hole's current configuration.\nAuthentication via header or cookie is required for the endpoint.\nThe archive contains the password hashes and the TOTP secret, so application sessions without `webserver.api.app_sudo` cannot export it.\n",
      operationId: 'get_teleporter',
    },
  })
  .post('/teleporter', ({ body }) => { throw new Error('Not implemented') }, {
    body: TeleporterModel.post_teleporterBody,
    response: {
      200: TeleporterModel.post_teleporterResponse200,
      400: TeleporterModel.post_teleporterResponse400,
      401: TeleporterModel.post_teleporterResponse401,
      403: TeleporterModel.post_teleporterResponse403,
    },
    detail: {
      tags: ['Pi-hole configuration'],
      summary: 'Import Pi-hole settings',
      description:
        'Upload a Pi-hole Teleporter archive to (partially) restore from it. Note that this will overwrite your current configuration.\nAuthentication via header or cookie is required for the endpoint.\n',
      operationId: 'post_teleporter',
    },
  })
