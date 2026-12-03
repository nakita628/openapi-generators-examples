import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { AddonModel } from './model'

export const addon = new Elysia()
  .model({ Error: ErrorSchema })
  .put('/addon', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Addon'],
      summary: 'Update an installed app',
      description:
        'Updates the application installation for the user.\n\nThis endpoint is intended to be used by Bitbucket Connect apps\nand only supports JWT authentication -- that is how Bitbucket\nidentifies the particular installation of the app. Developers\nwith applications registered in the "Develop Apps" section\nof Bitbucket need not use this endpoint as updates for those\napplications can be sent out via the UI of that section.\n\nPassing an empty body will update the installation using the\nexisting descriptor URL.\n\n```\n$ curl -X PUT https://api.bitbucket.org/2.0/addon \\\n  -H "Authorization: JWT <JWT Token>" \\\n  --header "Content-Type: application/json" \\\n  --data \'{}\'\n```\n\nThe new `descriptor` for the installation can be also provided\nin the body directly.\n\n```\n$ curl -X PUT https://api.bitbucket.org/2.0/addon \\\n  -H "Authorization: JWT <JWT Token>" \\\n  --header "Content-Type: application/json" \\\n  --data \'{"descriptor": $NEW_DESCRIPTOR}\'\n```\n\nIn both these modes the URL of the descriptor cannot be changed. To\nchange the descriptor location and upgrade an installation\nthe request must be made exclusively with a `descriptor_url`.\n\n ```\n$ curl -X PUT https://api.bitbucket.org/2.0/addon \\\n  -H "Authorization: JWT <JWT Token>" \\\n  --header "Content-Type: application/json" \\\n  --data \'{"descriptor_url": $NEW_URL}\'\n```\n\nThe `descriptor_url` must exactly match the marketplace registration\nthat Atlassian has for the application. Contact your Atlassian\ndeveloper advocate to update this registration. Once the registration\nhas been updated you may call this resource for each installation.\n\nNote that the scopes of the application cannot be increased\nin the new descriptor nor reduced to none.',
      operationId: 'putAddon',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })
  .delete('/addon', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Addon'],
      summary: 'Delete an app',
      description:
        'Deletes the application for the user.\n\nThis endpoint is intended to be used by Bitbucket Connect apps\nand only supports JWT authentication -- that is how Bitbucket\nidentifies the particular installation of the app. Developers\nwith applications registered in the "Develop Apps" section\nof Bitbucket Marketplace need not use this endpoint as\nupdates for those applications can be sent out via the\nUI of that section.\n\n```\n$ curl -X DELETE https://api.bitbucket.org/2.0/addon \\\n  -H "Authorization: JWT <JWT Token>"\n```',
      operationId: 'deleteAddon',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/addon/:addon_key/client-key', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddonModel.getAddonByAddon_keyClientKeyParams,
    response: { 200: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Addon'],
      summary: 'Get the client key of a Connect addon',
      description:
        'Get the client key of the Connect addon associated with a Forge app install via forgeAppId linkage.\n\nThis endpoint is part of the Connect -> Forge migration tooling. It is intended to be used by a Forge app\nusing `asApp().requestBitbucket()` only.\nPrerequisite: app developer needs to register the linkage between their Connect and Forge app by setting\n`forgeAppId` in the Connect addon descriptor to `app.id` from Forge app manifest, then update the installations.\nIf the request came from an installation of a registered Forge app, the client key of the linked Connect addon\ninstalled in the same workspace will be returned.\n\n```\napi.asApp().requestBitbucket(route`/2.0/addon/{addon-key}/client-key`)\n```',
      operationId: 'getAddonByAddon_keyClientKey',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })
