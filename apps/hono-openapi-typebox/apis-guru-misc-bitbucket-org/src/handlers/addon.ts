import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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
      description:
        'Updates the application installation for the user.\n\nThis endpoint is intended to be used by Bitbucket Connect apps\nand only supports JWT authentication -- that is how Bitbucket\nidentifies the particular installation of the app. Developers\nwith applications registered in the "Develop Apps" section\nof Bitbucket need not use this endpoint as updates for those\napplications can be sent out via the UI of that section.\n\nPassing an empty body will update the installation using the\nexisting descriptor URL.\n\n```\n$ curl -X PUT https://api.bitbucket.org/2.0/addon \\\n  -H "Authorization: JWT <JWT Token>" \\\n  --header "Content-Type: application/json" \\\n  --data \'{}\'\n```\n\nThe new `descriptor` for the installation can be also provided\nin the body directly.\n\n```\n$ curl -X PUT https://api.bitbucket.org/2.0/addon \\\n  -H "Authorization: JWT <JWT Token>" \\\n  --header "Content-Type: application/json" \\\n  --data \'{"descriptor": $NEW_DESCRIPTOR}\'\n```\n\nIn both these modes the URL of the descriptor cannot be changed. To\nchange the descriptor location and upgrade an installation\nthe request must be made exclusively with a `descriptor_url`.\n\n ```\n$ curl -X PUT https://api.bitbucket.org/2.0/addon \\\n  -H "Authorization: JWT <JWT Token>" \\\n  --header "Content-Type: application/json" \\\n  --data \'{"descriptor_url": $NEW_URL}\'\n```\n\nThe `descriptor_url` must exactly match the marketplace registration\nthat Atlassian has for the application. Contact your Atlassian\ndeveloper advocate to update this registration. Once the registration\nhas been updated you may call this resource for each installation.\n\nNote that the scopes of the application cannot be increased\nin the new descriptor nor reduced to none.',
      responses: {
        '204': {
          description:
            'Request has succeeded. The installation has been updated to the new descriptor.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Scopes have increased or decreased to none.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'No authorization.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Improper authentication.',
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
      summary: 'Update an installed app',
      tags: ['Addon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/addon',
    describeRoute({
      description:
        'Deletes the application for the user.\n\nThis endpoint is intended to be used by Bitbucket Connect apps\nand only supports JWT authentication -- that is how Bitbucket\nidentifies the particular installation of the app. Developers\nwith applications registered in the "Develop Apps" section\nof Bitbucket Marketplace need not use this endpoint as\nupdates for those applications can be sent out via the\nUI of that section.\n\n```\n$ curl -X DELETE https://api.bitbucket.org/2.0/addon \\\n  -H "Authorization: JWT <JWT Token>"\n```',
      responses: {
        '204': {
          description: 'Request has succeeded. The application has been deleted for the user.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'No authorization.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Improper authentication.',
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
      summary: 'Delete an app',
      tags: ['Addon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addon/linkers',
    describeRoute({
      description:
        'Gets a list of all [linkers](/cloud/bitbucket/modules/linker/)\nfor the authenticated application.',
      responses: {
        '200': { description: 'Successful.' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication must use app JWT',
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
      summary: 'List linkers for an app',
      tags: ['Addon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addon/linkers/:linker_key',
    describeRoute({
      description:
        'Gets a [linker](/cloud/bitbucket/modules/linker/) specified by `linker_key`\nfor the authenticated application.',
      responses: {
        '200': { description: 'Successful.' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication must use app JWT',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The linker does not exist.',
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
      summary: 'Get a linker for an app',
      tags: ['Addon'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ linker_key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addon/linkers/:linker_key/values',
    describeRoute({
      description:
        'Gets a list of all [linker](/cloud/bitbucket/modules/linker/) values for the\nspecified linker of the authenticated application.\n\nA linker value lets applications supply values to modify its regular expression.\n\nThe base regular expression must use a Bitbucket-specific match group `(?K)`\nwhich will be translated to `([\\w\\-]+)`. A value must match this pattern.\n\n[Read more about linker values](/cloud/bitbucket/modules/linker/#usingthebitbucketapitosupplyvalues)',
      responses: {
        '200': { description: 'Successful.' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication must use app JWT',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The linker does not exist.',
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
      summary: 'List linker values for a linker',
      tags: ['Addon'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ linker_key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/addon/linkers/:linker_key/values',
    describeRoute({
      description:
        'Bulk update [linker](/cloud/bitbucket/modules/linker/) values for the specified\nlinker of the authenticated application.\n\nA linker value lets applications supply values to modify its regular expression.\n\nThe base regular expression must use a Bitbucket-specific match group `(?K)`\nwhich will be translated to `([\\w\\-]+)`. A value must match this pattern.\n\n[Read more about linker values](/cloud/bitbucket/modules/linker/#usingthebitbucketapitosupplyvalues)',
      responses: {
        '204': { description: 'Successfully updated the linker values.' },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Invalid input.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication must use app JWT',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The linker does not exist.',
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
      summary: 'Update a linker value',
      tags: ['Addon'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ linker_key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addon/linkers/:linker_key/values',
    describeRoute({
      description:
        'Creates a [linker](/cloud/bitbucket/modules/linker/) value for the specified\nlinker of authenticated application.\n\nA linker value lets applications supply values to modify its regular expression.\n\nThe base regular expression must use a Bitbucket-specific match group `(?K)`\nwhich will be translated to `([\\w\\-]+)`. A value must match this pattern.\n\n[Read more about linker values](/cloud/bitbucket/modules/linker/#usingthebitbucketapitosupplyvalues)',
      responses: {
        '201': { description: 'Successfully created the linker value.' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication must use app JWT',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The linker does not exist.',
        },
        '409': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The linker already has the value being added.',
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
      summary: 'Create a linker value',
      tags: ['Addon'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ linker_key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/addon/linkers/:linker_key/values',
    describeRoute({
      description:
        'Delete all [linker](/cloud/bitbucket/modules/linker/) values for the\nspecified linker of the authenticated application.',
      responses: {
        '204': { description: 'Successfully deleted the linker values.' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication must use app JWT',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The linker does not exist.',
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
      summary: 'Delete all linker values',
      tags: ['Addon'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ linker_key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addon/linkers/:linker_key/values/:value_id',
    describeRoute({
      description:
        'Get a single [linker](/cloud/bitbucket/modules/linker/) value\nof the authenticated application.',
      responses: {
        '200': { description: 'Successful.' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication must use app JWT',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The linker value does not exist.',
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
      summary: 'Get a linker value',
      tags: ['Addon'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          linker_key: Type.String(),
          value_id: Codec(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/addon/linkers/:linker_key/values/:value_id',
    describeRoute({
      description:
        'Delete a single [linker](/cloud/bitbucket/modules/linker/) value\nof the authenticated application.',
      responses: {
        '204': { description: 'Successfully deleted the linker value.' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Authentication must use app JWT',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'The linker value does not exist.',
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
      summary: 'Delete a linker value',
      tags: ['Addon'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          linker_key: Type.String(),
          value_id: Codec(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
