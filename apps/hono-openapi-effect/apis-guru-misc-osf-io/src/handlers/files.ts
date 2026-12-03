import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const filesHandler = new Hono()
  .get(
    '/files/:file_id/',
    describeRoute({
      description:
        "Retrieves the details of a file (or folder)\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested file, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.\n### Waterbutler API actions\n\nFiles can be modified through the Waterbutler API routes found in `links` (`new_folder`, `move`, `upload`, `download`, and `delete`).\n\n#### Download (files)\n\nTo download a file, issue a GET request against the download link. The response will have the Content-Disposition header set, which will will trigger a download in a browser.\n\n#### Create Subfolder (folders)\n\nYou can create a subfolder of an existing folder by issuing a PUT request against the new_folder link. The ?kind=folder portion of the query parameter is already included in the new_folder link. The name of the new subfolder should be provided in the name query parameter. The response will contain a WaterButler folder entity. If a folder with that name already exists in the parent directory, the server will return a 409 Conflict error response.\n\n#### Upload New File (folders)\n\n\n  To upload a file to a folder, issue a PUT request to the folder's upload link with the raw file data in the request body, and the kind and name query parameters set to 'file' and the desired name of the file. The response will contain a WaterButler file entity that describes the new file. If a file with the same name already exists in the folder, the server will return a 409 Conflict error response.\n\n\n#### Update Existing File (file)\n\nTo update an existing file, issue a PUT request to the file's upload link with the raw file data in the request body and the kind query parameter set to \"file\". The update action will create a new version of the file. The response will contain a WaterButler file entity that describes the updated file.\n\n#### Rename (files, folders)\n\nTo rename a file or folder, issue a POST request to the move link with the action body parameter set to \"rename\" and the rename body parameter set to the desired name. The response will contain either a folder entity or file entity with the new name.\n\n#### Move & Copy (files, folders)\n\nMove and copy actions both use the same request structure, a POST to the move url, but with different values for the action body parameters. The path parameter is also required and should be the OSF path attribute of the folder being written to. The rename and conflict parameters are optional. If you wish to change the name of the file or folder at its destination, set the rename parameter to the new name. The conflict param governs how name clashes are resolved. Possible values are replace and keep. replace is the default and will overwrite the file that already exists in the target folder. keep will attempt to keep both by adding a suffix to the new file's name until it no longer conflicts. The suffix will be ' (x)' where x is a increasing integer starting from 1. This behavior is intended to mimic that of the OS X Finder. The response will contain either a folder entity or file entity with the new name.\nFiles and folders can also be moved between nodes and providers. The resource parameter is the id of the node under which the file/folder should be moved. It must agree with the path parameter, that is the path must identify a valid folder under the node identified by resource. Likewise, the provider parameter may be used to move the file/folder to another storage provider, but both the resource and path parameters must belong to a node and folder already extant on that provider. Both resource and provider default to the current node and providers.\nIf a moved/copied file is overwriting an existing file, a 200 OK response will be returned. Otherwise, a 201 Created will be returned.\n\n#### Delete (file, folders)\n\nTo delete a file or folder send a DELETE request to the delete link. Nothing will be returned in the response body.",
      operationId: 'files_detail',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      attributes: Schema.optionalKey(
                        Schema.Struct({
                          checkout: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'SOON TO BE DEPRECATED, see relationships checkout.',
                              readOnly: true,
                            }),
                          ),
                          current_user_can_comment: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Whether or not the current user is allowed to post comments.',
                              readOnly: true,
                            }),
                          ),
                          current_version: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Version number of the file.',
                              readOnly: true,
                            }),
                          ),
                          date_created: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The time at which the file was created, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            }),
                          ),
                          date_modified: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The time at which the file was last modified, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            }),
                          ),
                          delete_allowed: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Whether or not deletion of the file is allowed.',
                              readOnly: true,
                            }),
                          ),
                          extra: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Extra information, contains `hashes` (`sha256`, `md5`) and `downloads` count.',
                              readOnly: true,
                            }),
                          ),
                          guid: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Global unique identifier (GUID) for this file (if one has been assigned).',
                              readOnly: true,
                            }),
                          ),
                          kind: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The kind of files object it is (`file` or `folder`).',
                              readOnly: true,
                            }),
                          ),
                          last_touched: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The time at which the file external metadata was last retrieved as an iso8601 formatted timestamp (does not apply to OSF Storage files).',
                              readOnly: true,
                            }),
                          ),
                          materialized_path: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Unix-style path to the file relative to the provider root.',
                              readOnly: true,
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Name of the file',
                              readOnly: false,
                            }),
                          ),
                          path: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The unique identifier for this file entity for this project and storage provider.',
                              readOnly: true,
                            }),
                          ),
                          provider: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The id of the file provider (e.g., `osfstorage`)',
                              readOnly: true,
                            }),
                          ),
                          size: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Size of the file in bytes.',
                              readOnly: true,
                            }),
                          ),
                          tags: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'A list of strings that describe this file, as entered by project contributors.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description: 'The properties of the file entity.',
                          readOnly: false,
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The identifier of the file entity.',
                          readOnly: true,
                        }),
                      ),
                      links: Schema.optionalKey(
                        Schema.Struct({
                          delete: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description: 'The Waterbutler API route for file deletions.',
                              readOnly: true,
                            }),
                          ),
                          download: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description: 'The Waterbutler API route for file downloads.',
                              readOnly: true,
                            }),
                          ),
                          info: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description:
                                "A link to the page to view a file's information or a folder's contents.",
                              readOnly: true,
                            }),
                          ),
                          move: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description: 'The Waterbutler API route for file moves.',
                              readOnly: true,
                            }),
                          ),
                          new_folder: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description:
                                'The Waterbutler API route for creating a new subfolder (does not exist for files).',
                              readOnly: true,
                            }),
                          ),
                          self: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description: 'A link to the detail page for the file.',
                              readOnly: true,
                            }),
                          ),
                          upload: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description: 'The Waterbutler API route for file uploads.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description: 'Links to alternative representations of the file entity.',
                          readOnly: true,
                        }),
                      ),
                      relationships: Schema.optionalKey(
                        Schema.Struct({
                          checkout: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description: 'A link to the user who checked out the file.',
                              readOnly: true,
                            }),
                          ),
                          comments: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description: 'A link to the comments on the file.',
                              readOnly: true,
                            }),
                          ),
                          node: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description: 'A link to the node the file is on.',
                              readOnly: true,
                            }),
                          ),
                          versions: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description: 'A link to the versions of the file.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description:
                            'Links to other entities or entity collections that have a relationship to the file entity.',
                          readOnly: true,
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The type identifier of the file entity (`files`).',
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
                    data: {
                      attributes: {
                        checkout: null,
                        current_user_can_comment: true,
                        current_version: 1,
                        date_created: '2014-10-17T19:24:12.264Z',
                        date_modified: '2014-10-17T19:24:12.264Z',
                        delete_allowed: true,
                        extra: {
                          downloads: 442,
                          hashes: {
                            md5: '44325d4f13b09f3769ede09d7c20a82c',
                            sha256:
                              '2450eb9ff3db92a1bff370368b0552b270bd4b5ca0745b773c37d2662f94df8e',
                          },
                        },
                        guid: 'sejcv',
                        kind: 'file',
                        last_touched: '2015-09-18T01:11:16.328000',
                        materialized_path: '/OSC2012.pdf',
                        name: 'OSC2012.pdf',
                        path: '/553e69248c5e4a219919ea54',
                        provider: 'osfstorage',
                        size: 216945,
                        tags: [],
                      },
                      id: '553e69248c5e4a219919ea54',
                      links: {
                        delete:
                          'https://files.osf.io/v1/resources/ezcuj/providers/osfstorage/553e69248c5e4a219919ea54',
                        download:
                          'https://files.osf.io/v1/resources/ezcuj/providers/osfstorage/553e69248c5e4a219919ea54',
                        info: 'https://api.osf.io/v2/files/553e69248c5e4a219919ea54/',
                        move: 'https://files.osf.io/v1/resources/ezcuj/providers/osfstorage/553e69248c5e4a219919ea54',
                        self: 'https://api.osf.io/v2/files/553e69248c5e4a219919ea54/',
                        upload:
                          'https://files.osf.io/v1/resources/ezcuj/providers/osfstorage/553e69248c5e4a219919ea54',
                      },
                      relationships: {
                        comments: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/nodes/ezcuj/comments/?filter%5Btarget%5D=sejcv',
                              meta: {},
                            },
                          },
                        },
                        node: {
                          links: {
                            related: { href: 'https://api.osf.io/v2/nodes/ezcuj/', meta: {} },
                          },
                        },
                        versions: {
                          links: {
                            related: {
                              href: 'https://api.osf.io/v2/files/553e69248c5e4a219919ea54/versions/',
                              meta: {},
                            },
                          },
                        },
                      },
                      type: 'files',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a file',
      tags: ['Files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/files/:file_id/',
    describeRoute({
      description:
        'Updates the specified file by setting the values of the parameters passed. Any parameters not provided will be left unchanged.\n#### Returns\nReturns JSON with a `data` key containing the new representation of the updated file, if the request is successful.\n\nIf the request is unsuccessful, JSON with an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'files_patch',
      responses: { '200': { description: 'OK' } },
      summary: 'Update a file',
      tags: ['Files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            { data: { attributes: { name: 'new file name.jpg' }, id: '{file_id}', type: 'files' } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions/',
    describeRoute({
      description:
        '\nA paginated list of all file versions.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 file versions. Each resource in the array is a separate file version object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'files_versions',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      attributes: Schema.optionalKey(
                        Schema.Struct({
                          content_type: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description: 'MIME content-type for the file (null if unavailable).',
                              readOnly: true,
                            }),
                          ),
                          date_created: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The date of the file version creation, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            }),
                          ),
                          size: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Size of the file in bytes.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description: 'The properties of the file versions entity.',
                          readOnly: true,
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The identifier of the file version.',
                          readOnly: true,
                        }),
                      ),
                      links: Schema.optionalKey(
                        Schema.Struct({
                          html: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description: 'A link to the html version page.',
                              readOnly: true,
                            }),
                          ),
                          self: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description: 'A link to the detail page for a file version.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description:
                            'Links to alternative representations of the file version entity.',
                          readOnly: true,
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The type identifier of the file versions entity (`file_versions`).',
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
                          content_type: 'application/octet-stream',
                          date_created: '2017-01-01T12:34:56.78910',
                          size: 216945,
                        },
                        id: '1',
                        links: {
                          html: 'https://osf.io/ezcuj/files/osfstorage/553e69248c5e4a219919ea54?revision=1',
                          self: 'https://api.osf.io/v2/files/553e69248c5e4a219919ea54/versions/1/',
                        },
                        type: 'file_versions',
                      },
                    ],
                    links: {
                      first: null,
                      last: null,
                      meta: { per_page: 10, total: 1 },
                      next: null,
                      prev: null,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all file versions',
      tags: ['Files'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/versions/:version_id/',
    describeRoute({
      description:
        'Retrieves the details of a file version\n#### Returns\n\nReturns a JSON object with a `data` key containing the representation of the requested file, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
      operationId: 'files_version_detail',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      attributes: Schema.optionalKey(
                        Schema.Struct({
                          content_type: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description: 'MIME content-type for the file (null if unavailable).',
                              readOnly: true,
                            }),
                          ),
                          date_created: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The date of the file version creation, as an iso8601 formatted timestamp.',
                              readOnly: true,
                            }),
                          ),
                          size: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Size of the file in bytes.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description: 'The properties of the file versions entity.',
                          readOnly: true,
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The identifier of the file version.',
                          readOnly: true,
                        }),
                      ),
                      links: Schema.optionalKey(
                        Schema.Struct({
                          html: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description: 'A link to the html version page.',
                              readOnly: true,
                            }),
                          ),
                          self: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description: 'A link to the detail page for a file version.',
                              readOnly: true,
                            }),
                          ),
                        }).annotate({
                          description:
                            'Links to alternative representations of the file version entity.',
                          readOnly: true,
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The type identifier of the file versions entity (`file_versions`).',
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
                    data: {
                      attributes: {
                        content_type: 'application/octet-stream',
                        date_created: '2017-01-01T12:34:56.78910',
                        size: 216945,
                      },
                      id: '1',
                      links: {
                        html: 'https://osf.io/ezcuj/files/osfstorage/553e69248c5e4a219919ea54?revision=1',
                        self: 'https://api.osf.io/v2/files/553e69248c5e4a219919ea54/versions/1/',
                      },
                      type: 'file_versions',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve a file version',
      tags: ['Files'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_id: Schema.String, version_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
