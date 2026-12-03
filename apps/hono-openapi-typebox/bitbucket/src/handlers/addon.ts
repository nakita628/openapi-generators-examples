import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const addonHandler = new Hono()
  .put(
    '/addon',
    describeRoute({
      tags: ['Addon'],
      description:
        'Updates the application installation for the user.\n\nThis endpoint is intended to be used by Bitbucket Connect apps\nand only supports JWT authentication -- that is how Bitbucket\nidentifies the particular installation of the app. Developers\nwith applications registered in the "Develop Apps" section\nof Bitbucket need not use this endpoint as updates for those\napplications can be sent out via the UI of that section.\n\nPassing an empty body will update the installation using the\nexisting descriptor URL.\n\n```\n$ curl -X PUT https://api.bitbucket.org/2.0/addon \\\n  -H "Authorization: JWT <JWT Token>" \\\n  --header "Content-Type: application/json" \\\n  --data \'{}\'\n```\n\nThe new `descriptor` for the installation can be also provided\nin the body directly.\n\n```\n$ curl -X PUT https://api.bitbucket.org/2.0/addon \\\n  -H "Authorization: JWT <JWT Token>" \\\n  --header "Content-Type: application/json" \\\n  --data \'{"descriptor": $NEW_DESCRIPTOR}\'\n```\n\nIn both these modes the URL of the descriptor cannot be changed. To\nchange the descriptor location and upgrade an installation\nthe request must be made exclusively with a `descriptor_url`.\n\n ```\n$ curl -X PUT https://api.bitbucket.org/2.0/addon \\\n  -H "Authorization: JWT <JWT Token>" \\\n  --header "Content-Type: application/json" \\\n  --data \'{"descriptor_url": $NEW_URL}\'\n```\n\nThe `descriptor_url` must exactly match the marketplace registration\nthat Atlassian has for the application. Contact your Atlassian\ndeveloper advocate to update this registration. Once the registration\nhas been updated you may call this resource for each installation.\n\nNote that the scopes of the application cannot be increased\nin the new descriptor nor reduced to none.',
      summary: 'Update an installed app',
      responses: {
        '204': {
          description:
            'Request has succeeded. The installation has been updated to the new descriptor.',
        },
        '400': {
          description: 'Scopes have increased or decreased to none.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'No authorization.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: 'Improper authentication.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/addon',
    describeRoute({
      tags: ['Addon'],
      description:
        'Deletes the application for the user.\n\nThis endpoint is intended to be used by Bitbucket Connect apps\nand only supports JWT authentication -- that is how Bitbucket\nidentifies the particular installation of the app. Developers\nwith applications registered in the "Develop Apps" section\nof Bitbucket Marketplace need not use this endpoint as\nupdates for those applications can be sent out via the\nUI of that section.\n\n```\n$ curl -X DELETE https://api.bitbucket.org/2.0/addon \\\n  -H "Authorization: JWT <JWT Token>"\n```',
      summary: 'Delete an app',
      responses: {
        '204': {
          description: 'Request has succeeded. The application has been deleted for the user.',
        },
        '401': {
          description: 'No authorization.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: 'Improper authentication.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addon/:addon_key/client-key',
    describeRoute({
      tags: ['Addon'],
      description:
        'Get the client key of the Connect addon associated with a Forge app install via forgeAppId linkage.\n\nThis endpoint is part of the Connect -> Forge migration tooling. It is intended to be used by a Forge app\nusing `asApp().requestBitbucket()` only.\nPrerequisite: app developer needs to register the linkage between their Connect and Forge app by setting\n`forgeAppId` in the Connect addon descriptor to `app.id` from Forge app manifest, then update the installations.\nIf the request came from an installation of a registered Forge app, the client key of the linked Connect addon\ninstalled in the same workspace will be returned.\n\n```\napi.asApp().requestBitbucket(route`/2.0/addon/{addon-key}/client-key`)\n```',
      summary: 'Get the client key of a Connect addon',
      responses: {
        '200': {
          description:
            'The client key of the Connect addon linked to the Forge app installation where the request was made',
        },
        '401': {
          description: 'Invalid authentication.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: 'Improper authorization.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'The Connect addon or the Forge app does not exist.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ addon_key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
