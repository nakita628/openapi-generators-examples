import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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

export const addonsHandler = new Hono().get(
  '/addons/',
  describeRoute({
    description:
      '\nA paginated list of addons configurable with the OSF, for read purposes only.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 addons. Each resource in the array is a separate addon object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
    operationId: 'addons_list',
    responses: {
      '200': {
        content: {
          '*/*': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Array(
                  Type.Object({
                    attributes: Type.Optional(
                      Type.Object(
                        {
                          categories: Type.Optional(
                            Type.Array(
                              Type.Union([
                                Type.Literal('documentation'),
                                Type.Literal('storage'),
                                Type.Literal('bibliography'),
                                Type.Literal('other'),
                                Type.Literal('security'),
                                Type.Literal('citations'),
                              ]),
                              {
                                description: 'List of categories this addon belongs to.',
                                readOnly: true,
                              },
                            ),
                          ),
                          description: Type.Optional(
                            Type.String({
                              description: 'The description of the service provider.',
                              readOnly: true,
                            }),
                          ),
                          name: Type.Optional(
                            Type.String({
                              description: 'The name of the third-party service provider.',
                              readOnly: true,
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description: 'The URL to the third-party service provider.',
                              readOnly: true,
                            }),
                          ),
                        },
                        { description: 'The properties of the addon entity.', readOnly: true },
                      ),
                    ),
                    id: Type.Optional(
                      Type.String({
                        description: 'The identifier of the addon entity.',
                        readOnly: true,
                      }),
                    ),
                    type: Type.Optional(
                      Type.String({
                        description: 'The type identifier of the addon entity (`addons`).',
                        readOnly: true,
                      }),
                    ),
                  }),
                ),
              ),
            ),
          },
          'application/json': {
            examples: {
              response: {
                value: {
                  data: [
                    {
                      attributes: {
                        categories: ['storage'],
                        description:
                          'Box is a file storage add-on. Connect your Box account to an OSF project to interact with files hosted on Box via the OSF.',
                        name: 'Box',
                        url: 'http://www.box.com',
                      },
                      id: 'box',
                      links: {},
                      type: 'addon',
                    },
                    {
                      attributes: {
                        categories: ['storage'],
                        description:
                          'Dataverse is an open source software application to share, cite, and archive data. Connect your Dataverse account to share your Dataverse datasets via the OSF.',
                        name: 'Dataverse',
                        url: 'https://dataverse.harvard.edu/',
                      },
                      id: 'dataverse',
                      links: {},
                      type: 'addon',
                    },
                    {
                      attributes: {
                        categories: ['storage'],
                        description:
                          'Dropbox is a file storage add-on. Connect your Dropbox account to an OSF project to interact with files hosted on Dropbox via the OSF.',
                        name: 'Dropbox',
                        url: 'http://www.dropbox.com',
                      },
                      id: 'dropbox',
                      links: {},
                      type: 'addon',
                    },
                    {
                      attributes: {
                        categories: ['storage'],
                        description:
                          'Figshare is an online digital repository. Connect your figshare account to share your figshare files along with other materials in your OSF project.',
                        name: 'figshare',
                        url: 'http://www.figshare.com',
                      },
                      id: 'figshare',
                      links: {},
                      type: 'addon',
                    },
                    {
                      attributes: {
                        categories: ['storage'],
                        description:
                          'GitHub is a web-based Git repository hosting service. Connect your GitHub repo to your OSF project to share your code alongside other materials in your OSF project.',
                        name: 'GitHub',
                        url: 'http://www.github.com',
                      },
                      id: 'github',
                      links: {},
                      type: 'addon',
                    },
                    {
                      attributes: {
                        categories: ['citations'],
                        description:
                          'Mendeley is a reference management tool. Connecting Mendeley folders to OSF projects allows you and others to view, copy, and download citations that are relevant to your project from the Project Overview page.',
                        name: 'Mendeley',
                        url: 'http://www.mendeley.com',
                      },
                      id: 'mendeley',
                      links: {},
                      type: 'addon',
                    },
                    {
                      attributes: {
                        categories: ['citations'],
                        description:
                          'Zotero is a reference management tool. Connecting Zotero folders to OSF projects allows you and others to view, copy, and download citations that are relevant to your project from the Project Overview page.',
                        name: 'Zotero',
                        url: 'http://www.zotero.org',
                      },
                      id: 'zotero',
                      links: {},
                      type: 'addon',
                    },
                    {
                      attributes: {
                        categories: ['storage'],
                        description:
                          'ownCloud is an open source, self-hosted file sync and share app platform. Connect your ownCloud account to an OSF project to interact with files hosted on ownCloud via the OSF.',
                        name: 'ownCloud',
                        url: 'https://owncloud.org/',
                      },
                      id: 'owncloud',
                      links: {},
                      type: 'addon',
                    },
                    {
                      attributes: {
                        categories: ['storage'],
                        description:
                          'Amazon S3 is a file storage add-on. Connect your S3 account to an OSF project to interact with files hosted on S3 via the OSF.',
                        name: 'Amazon S3',
                        url: 'https://aws.amazon.com/s3/',
                      },
                      id: 's3',
                      links: {},
                      type: 'addon',
                    },
                    {
                      attributes: {
                        categories: ['storage'],
                        description:
                          'Google Drive is a file storage add-on. Connect your Google Drive account to an OSF project to interact with files hosted on Google Drive via the OSF.',
                        name: 'Google Drive',
                        url: 'https://drive.google.com',
                      },
                      id: 'googledrive',
                      links: {},
                      type: 'addon',
                    },
                  ],
                  links: {
                    first: null,
                    last: null,
                    meta: null,
                    next: null,
                    per_page: 1000,
                    prev: null,
                    total: 10,
                  },
                },
              },
            },
          },
        },
        description: 'OK',
      },
    },
    summary: 'List all addons',
    tags: ['Addons'],
  }),
  (c) => { throw new Error('Not implemented') },
)
