import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const pluginsHandler = new Hono()
  .get(
    '/plugins',
    describeRoute({
      deprecated: false,
      description: 'List all the installed plugins',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'JSON array containing the identifiers of the installed plugins',
                example: [
                  'explorer.js',
                  'authorization',
                  'connectivity-checks',
                  'dicom-web',
                  'gdcm',
                  'indexer',
                  'mysql-index',
                  'mysql-storage',
                  'neuro',
                  'odbc-index',
                  'odbc-storage',
                  'postgresql-index',
                  'postgresql-storage',
                  'serve-folders',
                  'stone-rtviewer',
                  'stone-webviewer',
                  'tcia',
                  'transfers',
                  'web-viewer',
                  'worklists',
                  'wsi',
                ],
              },
            },
          },
          description: '',
        },
      },
      summary: 'List plugins',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plugins/explorer.js',
    describeRoute({
      deprecated: false,
      description:
        'Get the JavaScript extensions that are installed by all the plugins using the `OrthancPluginExtendOrthancExplorer()` function of the plugin SDK. This route is for internal use of Orthanc Explorer.',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              examples: {},
              schema: { description: 'The JavaScript extensions' },
            },
          },
          description: '',
        },
      },
      summary: 'JavaScript extensions to Orthanc Explorer',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/plugins/:id',
    describeRoute({
      deprecated: false,
      description:
        'Get system information about the plugin whose identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'JSON object containing information about the plugin',
                example: {
                  Description:
                    'Implementation of DICOMweb (QIDO-RS, STOW-RS and WADO-RS) and WADO-URI.',
                  ExtendsOrthancExplorer: true,
                  ID: 'dicom-web',
                  RootUri: '../dicom-web/app/client/index.html',
                  Version: '1.7',
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get plugin',
      tags: ['System'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
