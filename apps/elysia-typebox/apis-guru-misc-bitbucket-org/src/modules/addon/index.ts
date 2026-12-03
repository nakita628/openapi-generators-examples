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
  .get('/addon/linkers', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: 'Error' },
    detail: {
      tags: ['Addon'],
      summary: 'List linkers for an app',
      description:
        'Gets a list of all [linkers](/cloud/bitbucket/modules/linker/)\nfor the authenticated application.',
      operationId: 'getAddonLinkers',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/addon/linkers/:linker_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddonModel.getAddonLinkersByLinker_keyParams,
    response: { 200: t.Void(), 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Addon'],
      summary: 'Get a linker for an app',
      description:
        'Gets a [linker](/cloud/bitbucket/modules/linker/) specified by `linker_key`\nfor the authenticated application.',
      operationId: 'getAddonLinkersByLinker_key',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/addon/linkers/:linker_key/values', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddonModel.getAddonLinkersByLinker_keyValuesParams,
    response: { 200: t.Void(), 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Addon'],
      summary: 'List linker values for a linker',
      description:
        'Gets a list of all [linker](/cloud/bitbucket/modules/linker/) values for the\nspecified linker of the authenticated application.\n\nA linker value lets applications supply values to modify its regular expression.\n\nThe base regular expression must use a Bitbucket-specific match group `(?K)`\nwhich will be translated to `([\\w\\-]+)`. A value must match this pattern.\n\n[Read more about linker values](/cloud/bitbucket/modules/linker/#usingthebitbucketapitosupplyvalues)',
      operationId: 'getAddonLinkersByLinker_keyValues',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })
  .put('/addon/linkers/:linker_key/values', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddonModel.putAddonLinkersByLinker_keyValuesParams,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Addon'],
      summary: 'Update a linker value',
      description:
        'Bulk update [linker](/cloud/bitbucket/modules/linker/) values for the specified\nlinker of the authenticated application.\n\nA linker value lets applications supply values to modify its regular expression.\n\nThe base regular expression must use a Bitbucket-specific match group `(?K)`\nwhich will be translated to `([\\w\\-]+)`. A value must match this pattern.\n\n[Read more about linker values](/cloud/bitbucket/modules/linker/#usingthebitbucketapitosupplyvalues)',
      operationId: 'putAddonLinkersByLinker_keyValues',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })
  .post('/addon/linkers/:linker_key/values', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddonModel.postAddonLinkersByLinker_keyValuesParams,
    response: { 201: t.Void(), 401: 'Error', 404: 'Error', 409: 'Error' },
    detail: {
      tags: ['Addon'],
      summary: 'Create a linker value',
      description:
        'Creates a [linker](/cloud/bitbucket/modules/linker/) value for the specified\nlinker of authenticated application.\n\nA linker value lets applications supply values to modify its regular expression.\n\nThe base regular expression must use a Bitbucket-specific match group `(?K)`\nwhich will be translated to `([\\w\\-]+)`. A value must match this pattern.\n\n[Read more about linker values](/cloud/bitbucket/modules/linker/#usingthebitbucketapitosupplyvalues)',
      operationId: 'postAddonLinkersByLinker_keyValues',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })
  .delete('/addon/linkers/:linker_key/values', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddonModel.deleteAddonLinkersByLinker_keyValuesParams,
    response: { 204: t.Void(), 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Addon'],
      summary: 'Delete all linker values',
      description:
        'Delete all [linker](/cloud/bitbucket/modules/linker/) values for the\nspecified linker of the authenticated application.',
      operationId: 'deleteAddonLinkersByLinker_keyValues',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/addon/linkers/:linker_key/values/:value_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddonModel.getAddonLinkersByLinker_keyValuesByValue_idParams,
    response: { 200: t.Void(), 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Addon'],
      summary: 'Get a linker value',
      description:
        'Get a single [linker](/cloud/bitbucket/modules/linker/) value\nof the authenticated application.',
      operationId: 'getAddonLinkersByLinker_keyValuesByValue_id',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })
  .delete('/addon/linkers/:linker_key/values/:value_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AddonModel.deleteAddonLinkersByLinker_keyValuesByValue_idParams,
    response: { 204: t.Void(), 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Addon'],
      summary: 'Delete a linker value',
      description:
        'Delete a single [linker](/cloud/bitbucket/modules/linker/) value\nof the authenticated application.',
      operationId: 'deleteAddonLinkersByLinker_keyValuesByValue_id',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })
