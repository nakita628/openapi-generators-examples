import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StandarderrorSchema,
  TraitStandardErrors401Response,
  TraitStandardErrors404Response,
} from '../components'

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

export const versionsHandler = new Hono()
  .post(
    '/versions/publish/anon',
    describeRoute({
      description:
        'Anonymously publish to API Docs.\n\nThis endpoint will take a JSON spec or a URL to a swagger or raml spec.\n\n```\n{\n  "specData": {...}\n}\n```\n\nor\n\n```\n{\n  "url": "http://petstore.swagger.io/v2/swagger.json"\n}\n```\n\nThe spec will be published to api-docs.io anonymously, which means you will not be able to update or remove this documentation.\n\nThe response will contain a url to the published documentation.\n\n```\n{\n  "url": "https://swagger-petstore.api-docs.io/v1.0.0"\n}\n```\n\n\nThe limitations of anonymous publishing\n* Cannot update/remove the documentation\n* Cannot choose the subdomain\n* Cannot choose the version\n* Cannot add theming',
      operationId: 'POST_versions-publish-anon',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { url: 'https://stoplight.api-docs.io/api-v1' } } },
              schema: resolver(toStandardSchemaV1(Type.Object({ url: Type.String() }))),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StandarderrorSchema)) },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StandarderrorSchema)) },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StandarderrorSchema)) },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StandarderrorSchema)) },
          },
          description: '',
        },
      },
      summary: 'Publish Anonymous',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          specData: Type.Optional(Type.Union([Type.Object({}), Type.String()])),
          url: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/versions/:versionId/export/:format',
    describeRoute({
      description:
        'Export a version to your choice of API specification.\n\n### Allowed Formats:\n\n- oas.json\n- oas.yaml\n- raml08.yaml\n- raml10.yaml\n- stoplight.json\n- stoplight.yaml\n\nThe stoplight format actually returns OAS (Swagger 2) with x-stoplight annotations. If you are exporting with the intent on importing back into Stoplight, this export format preserves the most information.\n\n### Example URL:\n\n`https://api.stoplight.io/v1/versions/123/export/oas.json`',
      operationId: 'GET_versions-versionId-export-format',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { info: { title: 'Test API', version: '1.0' }, paths: {}, swagger: '2.0' },
                },
              },
            },
            'text/yaml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([Type.Object({}), Type.String()], {
                    description:
                      'The specification. Returned as a string when YAML, object when JSON.',
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': TraitStandardErrors401Response,
        '404': TraitStandardErrors404Response,
      },
      summary: 'Export',
      tags: ['Versions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          versionId: Type.Optional(Type.String({ default: '' })),
          format: Type.Optional(
            Type.Union(
              [
                Type.Literal('oas.json'),
                Type.Literal('oas.yaml'),
                Type.Literal('raml08.yaml'),
                Type.Literal('raml10.yaml'),
                Type.Literal('stoplight.json'),
                Type.Literal('stoplight.yaml'),
              ],
              { default: 'oas.json' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/versions/:versionId/import',
    describeRoute({
      description:
        'Import the given specification into an existing version. \n\n**Warning, this is a destructive action! Any resources present in both the existing version, and the specification being imported, will be overwritten.**\n\nThis endpoint is particularly useful when you manage a specification file (Swagger or RAML) outside of Stoplight, and want to keep your Stoplight API version up to date as that specification changes.\n\nBy default, a "merge" is performed when importing. If a resource exists in the specification that you are importing, and in the Stoplight API, the resource will be overwritten. If a resource exists in the Stoplight API, but not in the spefication that you are importing, the resource will be left alone (and not deleted).\n\nYou can include an optional `options` property in the request body, to indicate if you would like to perform more of a replacement (instead of a merge). The options are documented in full in the response definition below these notes.\n\nTake this request + request body for example:\n\n`PUT https://api.stoplight.io/v1/versions/123/import`\n```json\n{\n  "url": "http://petstore.swagger.io/v2/swagger.json",\n  "options": {\n    "removeExtraEndpoints": true,\n    "removeExtraSchemas": true\n  }\n}\n```\n\nThis request will grab the swagger specification described at `http://petstore.swagger.io/v2/swagger.json`, and import it into the Stoplight API version with id `123`. Additionally, it will delete any existing endpoints or models that are not described in the petstore swagger being imported.\n\nInstead of a URL, you can provide the actual specification to be imported, either as a string (in the case of YAML) or an object (in the case of JSON). That request would look something like this:\n\n`PUT https://api.stoplight.io/v1/versions/123/import`\n```json\n{\n  "specData": {\n    "swagger": "2.0",\n    "info": {}\n    ... rest of spec\n  }\n}\n```',
      operationId: 'PUT_versions-versionId-import',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Object({
                      endpointCount: Type.Number(),
                      format: Type.Union([
                        Type.Literal('RAML08'),
                        Type.Literal('RAML10'),
                        Type.Literal('SWAGGER'),
                        Type.Literal('STOPLIGHTX'),
                      ]),
                      projectId: Type.String(),
                      schemaCount: Type.Number(),
                      testCount: Type.Number(),
                      textSectionCount: Type.Number(),
                      traitCount: Type.Number(),
                      versionId: Type.String(),
                      workspaceId: Type.String(),
                    }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': TraitStandardErrors401Response,
        '404': TraitStandardErrors404Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Import',
      tags: ['Versions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ versionId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            options: Type.Optional(
              Type.Object({
                removeExtraEndpoints: Type.Optional(
                  Type.Boolean({ description: 'Default: false.' }),
                ),
                removeExtraSchemas: Type.Optional(Type.Boolean({ description: 'Default: false.' })),
                removeExtraTextSections: Type.Optional(
                  Type.Boolean({ description: 'Default: false.' }),
                ),
                removeExtraTraits: Type.Optional(Type.Boolean({ description: 'Default: false.' })),
              }),
            ),
            specData: Type.Optional(Type.Union([Type.Object({}), Type.String()])),
            url: Type.Optional(Type.String()),
          },
          {
            examples: [
              {
                options: { removeExtraEndpoints: true, removeExtraModels: true },
                url: 'http://petstore.swagger.io/v2/swagger.json',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/versions/:versionId/publish',
    describeRoute({
      description:
        'Re-publish an API version in Stoplight. This will re-publish the given API version, with whatever publish settings have already been setup in the app.\n\nThis will only work with APIs that have previously been published at least once.\n\nThis works well with the #endpoint:957qEfc97BB5XGAeZ endpoint to augment your continuous integration processes, and automatically re-publish your documentation when certain events happen. Once such scenario is:\n\n1. Swagger is generated from your codebase, and pushed up to Github.\n2. A simple script that you write sends a request to the Stoplight API to import the new specification, passing in the URL to the swagger file on Github.\n3. After the import succeeds, and your API in Stoplight is up to date, the script sends a request to the Stoplight API (this endpoint) to re-publish your documentation.',
      operationId: 'POST_versions-versionId-publish',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    customDomain: 'https://help.stoplight.io/api-v1',
                    url: 'https://stoplight.api-docs.io/api-v1',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ customDomain: Type.Optional(Type.String()), url: Type.String() }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': TraitStandardErrors401Response,
        '404': TraitStandardErrors404Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Publish',
      tags: ['Versions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ versionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/versions/:versionId/unpublish',
    describeRoute({
      description: 'Unpublish the documentation associated with the given API version.',
      operationId: 'PUT_versions-versionId-unpublish',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { data: {} } } },
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Object({})) })),
              ),
            },
          },
          description: '',
        },
        '401': TraitStandardErrors401Response,
        '404': TraitStandardErrors404Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Unpublish',
      tags: ['Versions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ versionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
