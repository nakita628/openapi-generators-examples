import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AgentKeySchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals(['certified', 'undefined']).annotate({
      description:
        'Certification status of the security token (reset to `undefined` to trust a new certificate). If `certified`, inventory signature check will be enforced',
    }),
  ),
  value: Schema.String.annotate({
    description:
      'Certificate (or public key for <6.0 agents) used by the agent. Be careful write a "\\n" after header line and before footer line, JSON does not keep formatting in string.',
    jsonSchemaExamples: [
      '-----BEGIN CERTIFICATE-----\nMIIFqDCC[...]3tALNn\n-----END CERTIFICATE-----',
    ],
  }),
}).annotate({ description: 'Information about agent key or certificate' })

export type AgentKey = Schema.Schema.Type<typeof AgentKeySchema>

export const ApiEndpointsSchema = Schema.Array(
  Schema.Struct({
    endpointName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The endpoint name for key and its description for value',
      }),
    ),
    httpVerb: Schema.optionalKey(Schema.Unknown),
  }).annotate({
    description:
      'objects with two fields, the first one has the endpoint name as key and its description as value, the second one has HTTP verb to use (GET, POST PUT, DELETE) as key and the supported version an API path for value.',
    jsonSchemaExamples: [
      "{ 'listAcceptedNodes': 'List all accepted nodes with configurable details level', 'GET': '[8,9,10,11,12,13] /nodes' }",
    ],
  }),
)

export type ApiEndpoints = Schema.Schema.Type<typeof ApiEndpointsSchema>

export const ApiVersionSchema = Schema.Struct({
  all: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        status: Schema.Unknown.annotate({
          description: 'Status of the API, either maintained or deprecated',
          jsonSchemaExamples: ['maintained'],
        }),
        version: Schema.Number.check(Schema.isInt()).annotate({
          description: 'API Version',
          jsonSchemaExamples: [12],
        }),
      }),
    ).annotate({ description: 'List of API version and status' }),
  ),
  latest: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Latest API version available',
      jsonSchemaExamples: [12],
    }),
  ),
})

export type ApiVersion = Schema.Schema.Type<typeof ApiVersionSchema>

export const ApiVersionsSchema = Schema.Struct({
  all: Schema.optionalKey(
    Schema.Array(ApiVersionSchema).annotate({ description: 'List of API version and status' }),
  ),
  latest: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Latest API version available',
      jsonSchemaExamples: [12],
    }),
  ),
})

export type ApiVersions = Schema.Schema.Type<typeof ApiVersionsSchema>

export const ColorSchema = Schema.Struct({
  alpha: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ).annotate({ description: 'percentage of opacity', jsonSchemaExamples: [0.5] }),
  blue: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ).annotate({ description: 'percentage of blue component', jsonSchemaExamples: [0.235] }),
  green: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ).annotate({ description: 'percentage of green component', jsonSchemaExamples: [0.01] }),
  red: Schema.Number.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ).annotate({ description: 'percentage of red component', jsonSchemaExamples: [0.2] }),
})

export type Color = Schema.Schema.Type<typeof ColorSchema>

export const LogoSchema = Schema.Struct({
  enable: Schema.Boolean.annotate({ description: 'Whether the wide logo is displayed or not' }),
})

export type Logo = Schema.Schema.Type<typeof LogoSchema>

export const BrandingConfSchema = Schema.Struct({
  barColor: ColorSchema,
  displayBar: Schema.Boolean.annotate({ description: 'Whether header bar is displayed or not' }),
  displayBarLogin: Schema.Boolean.annotate({
    description: 'Whether header bar is displayed in login page or not',
  }),
  displayLabel: Schema.Boolean.annotate({
    description: "Whether header bar's label is displayed or not",
  }),
  displayMotd: Schema.Boolean.annotate({
    description: 'Whether the message of the day is displayed in login page or not',
  }),
  labelColor: ColorSchema,
  labelText: Schema.String.annotate({
    description: "The header bar's label title",
    jsonSchemaExamples: ['Production'],
  }),
  motd: Schema.String.annotate({
    description: 'Message of the day in login page',
    jsonSchemaExamples: ['Welcome, please sign in:'],
  }),
  smallLogo: LogoSchema,
  wideLogo: LogoSchema,
})

export type BrandingConf = Schema.Schema.Type<typeof BrandingConfSchema>

type CategoryType = {
  id: string
  name: string
  path: string
  subcategories: readonly CategoryType[]
}

export const CategorySchema: Schema.Codec<CategoryType, unknown> = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Category ID',
    jsonSchemaExamples: ['systemManagement'],
  }),
  name: Schema.String.annotate({
    description: "Category's name",
    jsonSchemaExamples: ['User Techniques'],
  }),
  path: Schema.String.annotate({
    description: "category's path",
    jsonSchemaExamples: ['systemSettings/systemManagement'],
  }),
  subcategories: Schema.Array(Schema.suspend(() => CategorySchema)).annotate({
    description: 'List of sub categories',
    jsonSchemaExamples: [[]],
  }),
})

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const CategoriesTreeSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Category ID', jsonSchemaExamples: ['/'] }),
  name: Schema.String.annotate({ description: "Category's name", jsonSchemaExamples: ['/'] }),
  path: Schema.String.annotate({ description: "Category's path", jsonSchemaExamples: [''] }),
  subcategories: Schema.Array(CategorySchema).annotate({ description: 'List of sub categories' }),
})

export type CategoriesTree = Schema.Schema.Type<typeof CategoriesTreeSchema>

export const ChangeRequestSchema = Schema.Struct({
  acceptable: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  changes: Schema.optionalKey(
    Schema.Struct({
      rules: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            action: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['modify Rule'] }),
            ),
          }),
        ),
      ),
    }),
  ),
  'created by': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Matthieu C.'] })),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [42] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Remove unused security policy'] }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['Deployed', 'Pending deployment', 'Cancelled', 'Pending validation', 'Open']),
  ),
}).annotate({ description: 'Content of the change request' })

export type ChangeRequest = Schema.Schema.Type<typeof ChangeRequestSchema>

export const CheckSchema = Schema.Struct({
  msg: Schema.String.annotate({
    description: 'Message about the check',
    jsonSchemaExamples: ['Only 2GB of RAM left'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the check',
    jsonSchemaExamples: ['RAM available'],
  }),
  status: Schema.Literals(['Critical', 'Warning', 'Ok']).annotate({
    description: 'The severity status of the check',
  }),
})

export type Check = Schema.Schema.Type<typeof CheckSchema>

export const CveCheckSchema = Schema.Struct({
  cveId: Schema.optionalKey(
    Schema.String.annotate({ description: 'CVE id', jsonSchemaExamples: ['CVE-2019-5953'] }),
  ),
  nodes: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Node id' })).annotate({
      description: 'Id of Nodes affected by this CVE',
    }),
  ),
  packages: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Name of the package affected',
            jsonSchemaExamples: ['libssh2-1'],
          }),
        ),
        version: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Version of the package affected',
            jsonSchemaExamples: ['1.7.0-1'],
          }),
        ),
      }).annotate({ description: 'Packages affected by this CVE' }),
    ).annotate({ description: 'packages affected by this CVE' }),
  ),
})

export type CveCheck = Schema.Schema.Type<typeof CveCheckSchema>

export const CveDetailsSchema = Schema.Struct({
  cvssv2: Schema.optionalKey(
    Schema.Struct({
      baseScore: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'CVSS V2 base score' }),
      ),
      vector: Schema.optionalKey(Schema.String.annotate({ description: 'CVSS V2 vector' })),
    }).annotate({ description: 'CVSS V2 of the CVE' }),
  ),
  cvssv3: Schema.optionalKey(
    Schema.Struct({
      baseScore: Schema.optionalKey(
        Schema.Number.annotate({ description: 'CVSS V3 base score', jsonSchemaExamples: [9.8] }),
      ),
      baseSeverity: Schema.optionalKey(
        Schema.Literals(['critical', 'high', 'medium', 'low', 'none']).annotate({
          description: 'CVSS V3 Severity',
        }),
      ),
      vector: Schema.optionalKey(
        Schema.String.annotate({
          description: 'CVSS V3 vector',
          jsonSchemaExamples: ['CVSS:3.0/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H'],
        }),
      ),
    }).annotate({ description: 'CVSS V3 of the CVE' }),
  ),
  cweIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'id of a CWE', jsonSchemaExamples: ['CWE-119'] }),
    ).annotate({ description: 'List of CWE (Common Weakness Enumeration) of the CVE' }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'CVE Description',
      jsonSchemaExamples: [
        'Buffer overflow in GNU Wget 1.20.1 and earlier allows remote attackers to cause a denial-of-service (DoS) or may execute an arbitrary code via unspecified vectors.',
      ],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'CVE id', jsonSchemaExamples: ['CVE-2019-5953'] }),
  ),
  lastModifiedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'last Date the CVE was modified',
      jsonSchemaExamples: ['2019-07-03 01:15:00+02'],
    }),
  ),
  publishedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'Date the CVE was published',
      jsonSchemaExamples: ['2019-05-17 18:29:00+02'],
    }),
  ),
})

export type CveDetails = Schema.Schema.Type<typeof CveDetailsSchema>

export const DatasourceSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the goal of the data source to create.',
      jsonSchemaExamples: ['Synchronize example data from the CMDB'],
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable or disable data source.',
      jsonSchemaExamples: [true],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of the data source to create.',
      jsonSchemaExamples: ['test-data-source'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The human readable name of the data source to create.',
      jsonSchemaExamples: ['Test data source'],
    }),
  ),
  runParameters: Schema.optionalKey(
    Schema.Struct({
      onGeneration: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Trigger a fetch at the beginning of a policy generation',
          jsonSchemaExamples: [true],
        }),
      ),
      onNewNode: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Trigger a fetch when a new node is accepted, for that node',
          jsonSchemaExamples: [true],
        }),
      ),
      schedule: Schema.optionalKey(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals(['scheduled', 'notscheduled']).annotate({
              description: '`scheduled` enables periodic update, `notscheduled` disables them',
              jsonSchemaExamples: ['scheduled'],
            }),
          ),
        }).annotate({ description: 'Configure if data source should be fetch periodically' }),
      ),
    }).annotate({
      description:
        'Parameters to configure when the data source is fetched to update node properties.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.Literal('HTTP').annotate({
          description: 'Data source type name',
          jsonSchemaExamples: ['HTTP'],
        }),
      ),
      parameters: Schema.optionalKey(
        Schema.Struct({
          checkSsl: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Check SSL certificate validity for https. Must be set to false for self-signed certificate',
              jsonSchemaExamples: [true],
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Name of the header',
                    jsonSchemaExamples: ['X-API-Key'],
                  }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Value of the header',
                    jsonSchemaExamples: ['05ce8e3d9df6'],
                  }),
                ),
              }),
            ).annotate({
              description: 'Represent HTTP headers for the query. Rudder expansion available.',
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON path (as defined in [the specification](https://github.com/jayway/JsonPath/), without the leading `$.`) to find the interesting sub-json or string/number/boolean value in the answer. Let empty to use the whole answer as value.',
            }),
          ),
          requestMethod: Schema.optionalKey(
            Schema.Literals(['GET', 'POST']).annotate({
              description: 'HTTP method to use to contact the URL.',
              jsonSchemaExamples: ['GET'],
            }),
          ),
          requestMode: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.Literal('byNode').annotate({
                  description: 'Node by node strategy',
                  jsonSchemaExamples: ['byNode'],
                }),
              ),
            }).annotate({
              description: 'Configure the strategy used to query the HTTP data source.',
            }),
          ),
          requestTimeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Timeout in seconds for each HTTP request',
              jsonSchemaExamples: [10],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL to contact. Rudder expansion available.',
              jsonSchemaExamples: ['http://jsonplaceholder.typicode.com/users/1'],
            }),
          ),
        }).annotate({
          description:
            'You can use Rudder variable expansion (`${rudder.node`, `${node.properties...}`)',
        }),
      ),
    }).annotate({ description: 'Define and configure data source type.' }),
  ),
  updateTimeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Duration in seconds before aborting data source update. The main goal is to prevent never ending requests. If a periodicity if configured, you should set that timeout at a lower value.',
      jsonSchemaExamples: [30],
    }),
  ),
})

export type Datasource = Schema.Schema.Type<typeof DatasourceSchema>

export const DirectiveSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human readable name of the directive',
      jsonSchemaExamples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is the directive enabled',
      jsonSchemaExamples: [true],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Directive id',
      jsonSchemaExamples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
    }),
  ),
  longDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the technique (rendered as markdown)',
      jsonSchemaExamples: [
        '# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)',
      ],
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Directive parameters (depends on the source technique)',
      jsonSchemaExamples: [
        {
          name: 'sections',
          sections: [
            {
              section: {
                name: 'File to manage',
                sections: [
                  {
                    section: {
                      name: 'File',
                      vars: [
                        { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_PATH', value: '/root/test' } },
                      ],
                    },
                  },
                  {
                    section: {
                      name: 'File cleaning options',
                      vars: [
                        { var: { name: 'FILE_AND_FOLDER_DELETION_DAYS', value: '0' } },
                        { var: { name: 'FILE_AND_FOLDER_DELETION_OPTION', value: 'none' } },
                        { var: { name: 'FILE_AND_FOLDER_DELETION_PATTERN', value: '.*' } },
                      ],
                    },
                  },
                  {
                    section: {
                      name: 'Permissions',
                      vars: [
                        {
                          var: {
                            name: 'FILE_AND_FOLDER_MANAGEMENT_CHECK_PERMISSIONS',
                            value: 'false',
                          },
                        },
                        { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_GROUP', value: '' } },
                        { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_OWNER', value: '' } },
                        { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_PERM', value: '000' } },
                        { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_RECURSIVE', value: '1' } },
                      ],
                    },
                  },
                  {
                    section: {
                      name: 'Post-modification hook',
                      vars: [
                        {
                          var: { name: 'FILE_AND_FOLDER_MANAGEMENT_POST_HOOK_COMMAND', value: '' },
                        },
                        {
                          var: { name: 'FILE_AND_FOLDER_MANAGEMENT_POST_HOOK_RUN', value: 'false' },
                        },
                      ],
                    },
                  },
                ],
                vars: [
                  { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_ACTION', value: 'copy' } },
                  { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_SOURCE', value: '/vagrant/node.sh' } },
                  { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_SYMLINK_ENFORCE', value: 'false' } },
                ],
              },
            },
          ],
        },
      ],
    }),
  ),
  policyMode: Schema.optionalKey(
    Schema.Literals(['enforce', 'audit']).annotate({
      description: 'Policy mode of the directive',
      jsonSchemaExamples: ['audit'],
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10),
    ).annotate({
      description: 'Directive priority. `0` has highest priority.',
      jsonSchemaExamples: [5],
    }),
  ),
  shortDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'One line directive description',
      jsonSchemaExamples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
    }),
  ),
  system: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true it is an internal Rudder directive',
      jsonSchemaExamples: [false],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Value of the `name` key',
            jsonSchemaExamples: ['value'],
          }),
        ),
      }).annotate({ jsonSchemaExamples: [{ customer: 'MyCompany' }] }),
    ),
  ),
  techniqueName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Directive id', jsonSchemaExamples: ['userManagement'] }),
  ),
  techniqueVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Directive id', jsonSchemaExamples: ['8.0'] }),
  ),
})

export type Directive = Schema.Schema.Type<typeof DirectiveSchema>

export const DirectiveNewSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human readable name of the directive',
      jsonSchemaExamples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is the directive enabled',
      jsonSchemaExamples: [true],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Directive id',
      jsonSchemaExamples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
    }),
  ),
  longDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the technique (rendered as markdown)',
      jsonSchemaExamples: [
        '# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)',
      ],
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Directive parameters (depends on the source technique)',
      jsonSchemaExamples: [
        {
          name: 'sections',
          sections: [
            {
              section: {
                name: 'File to manage',
                sections: [
                  {
                    section: {
                      name: 'File',
                      vars: [
                        { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_PATH', value: '/root/test' } },
                      ],
                    },
                  },
                  {
                    section: {
                      name: 'File cleaning options',
                      vars: [
                        { var: { name: 'FILE_AND_FOLDER_DELETION_DAYS', value: '0' } },
                        { var: { name: 'FILE_AND_FOLDER_DELETION_OPTION', value: 'none' } },
                        { var: { name: 'FILE_AND_FOLDER_DELETION_PATTERN', value: '.*' } },
                      ],
                    },
                  },
                  {
                    section: {
                      name: 'Permissions',
                      vars: [
                        {
                          var: {
                            name: 'FILE_AND_FOLDER_MANAGEMENT_CHECK_PERMISSIONS',
                            value: 'false',
                          },
                        },
                        { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_GROUP', value: '' } },
                        { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_OWNER', value: '' } },
                        { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_PERM', value: '000' } },
                        { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_RECURSIVE', value: '1' } },
                      ],
                    },
                  },
                  {
                    section: {
                      name: 'Post-modification hook',
                      vars: [
                        {
                          var: { name: 'FILE_AND_FOLDER_MANAGEMENT_POST_HOOK_COMMAND', value: '' },
                        },
                        {
                          var: { name: 'FILE_AND_FOLDER_MANAGEMENT_POST_HOOK_RUN', value: 'false' },
                        },
                      ],
                    },
                  },
                ],
                vars: [
                  { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_ACTION', value: 'copy' } },
                  { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_SOURCE', value: '/vagrant/node.sh' } },
                  { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_SYMLINK_ENFORCE', value: 'false' } },
                ],
              },
            },
          ],
        },
      ],
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10),
    ).annotate({
      description: 'Directive priority. `0` has highest priority.',
      jsonSchemaExamples: [5],
    }),
  ),
  shortDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'One line directive description',
      jsonSchemaExamples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The id of the directive the clone will be based onto. If this parameter if provided,  the new directive will be a clone of this source. Other value will override values from the source.',
      jsonSchemaExamples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
    }),
  ),
  system: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true it is an internal Rudder directive',
      jsonSchemaExamples: [false],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Value of the `name` key',
            jsonSchemaExamples: ['value'],
          }),
        ),
      }).annotate({ jsonSchemaExamples: [{ customer: 'MyCompany' }] }),
    ),
  ),
  techniqueName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Directive id', jsonSchemaExamples: ['userManagement'] }),
  ),
  techniqueVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Directive id', jsonSchemaExamples: ['8.0'] }),
  ),
})

export type DirectiveNew = Schema.Schema.Type<typeof DirectiveNewSchema>

export const TechniqueMethodCallSchema = Schema.Struct({
  component: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Component is used in reporting to identify this method call. You can see it as a name',
      jsonSchemaExamples: ['Install apache2'],
    }),
  ),
  condition: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Condition to run this method.',
      jsonSchemaExamples: ['linux.package_present_vim_repaired'],
    }),
  ),
  disableReporting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Should the reporting of this method be disabled',
      jsonSchemaExamples: [true],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Method call id',
      jsonSchemaExamples: ['6a8de98f-7829-4c1b-b4e7-b9387f27f279'],
    }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Id of the method called',
      jsonSchemaExamples: ['package_present'],
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Parameter name',
            jsonSchemaExamples: ['package'],
          }),
        ),
        value: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Parameter value',
            jsonSchemaExamples: ['apache2'],
          }),
        ),
      }),
    ).annotate({ description: 'Parameters for this method call' }),
  ),
})

export type TechniqueMethodCall = Schema.Schema.Type<typeof TechniqueMethodCallSchema>

type TechniqueBlockType = {
  calls?: readonly (Schema.Schema.Type<typeof TechniqueMethodCallSchema> | TechniqueBlockType)[]
  component?: string
  condition?: string
  id?: string
  reportingLogic?: { type?: string; value?: string }
}

export const TechniqueBlockSchema: Schema.Codec<TechniqueBlockType, unknown> = Schema.Struct({
  calls: Schema.optionalKey(
    Schema.Array(
      Schema.Union([TechniqueMethodCallSchema, Schema.suspend(() => TechniqueBlockSchema)]),
    ).annotate({
      description: 'Method and blocks contained by this block',
      jsonSchemaExamples: [[]],
    }),
  ),
  component: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Component is used in reporting to identify this method call. You can see it as a name',
      jsonSchemaExamples: ['Install my app'],
    }),
  ),
  condition: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Condition to run this method.',
      jsonSchemaExamples: ['linux.package_present_vim_repaired'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Method call id',
      jsonSchemaExamples: ['6a8de98f-7829-4c1b-b4e7-b9387f27f279'],
    }),
  ),
  reportingLogic: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'kind of reporting logic',
          jsonSchemaExamples: ['worst'],
        }),
      ),
      value: Schema.optionalKey(
        Schema.String.annotate({
          description: 'reporting value used for some reporting logic (ie focus)',
          jsonSchemaExamples: ['id/name of a component'],
        }),
      ),
    }),
  ),
})

export type TechniqueBlock = Schema.Schema.Type<typeof TechniqueBlockSchema>

export const TechniqueParameterSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'description of this parameter',
      jsonSchemaExamples: ['Name of a package to install'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'parameter id',
      jsonSchemaExamples: ['6a8de98f-7829-4c1b-b4e7-b9387f27f279'],
    }),
  ),
  mayBeEmpty: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'May the value given when creating a directive be empty',
      jsonSchemaExamples: [true],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Parameter name',
      jsonSchemaExamples: ['Package to install'],
    }),
  ),
})

export type TechniqueParameter = Schema.Schema.Type<typeof TechniqueParameterSchema>

export const TechniqueResourceSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'resource name. this is the relative path to the resource',
      jsonSchemaExamples: ['conf/my/app/new'],
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'State of the resource file. it can be a value between new, modified, deleted, untouched',
      jsonSchemaExamples: ['modified'],
    }),
  ),
})

export type TechniqueResource = Schema.Schema.Type<typeof TechniqueResourceSchema>

export const EditorTechniqueSchema = Schema.Struct({
  calls: Schema.optionalKey(
    Schema.Array(Schema.Union([TechniqueMethodCallSchema, TechniqueBlockSchema])).annotate({
      description: 'Method and blocks contained by this technique',
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description: 'category of this technique',
      jsonSchemaExamples: ['user_techniques'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'description of this technique',
      jsonSchemaExamples: ['This techniques apply generic security policies'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Technique id',
      jsonSchemaExamples: ['security-policy'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Technique name',
      jsonSchemaExamples: ['Security Policy'],
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(TechniqueParameterSchema).annotate({
      description: 'Parameters for this technique',
    }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(TechniqueResourceSchema).annotate({ description: 'Resources for this technique' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Source of the technique, always editor here',
      jsonSchemaExamples: ['editor'],
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'version of this technique',
      jsonSchemaExamples: ['1.0'],
    }),
  ),
})

export type EditorTechnique = Schema.Schema.Type<typeof EditorTechniqueSchema>

export const GroupSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Group description',
      jsonSchemaExamples: ['Documentation for the group'],
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the group',
      jsonSchemaExamples: ['Ubuntu 18.04 nodes'],
    }),
  ),
  dynamic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Should the group be dynamically refreshed (if not, it is a static group)',
  }),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Enable or disable the group',
  }),
  groupClass: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          'Conditions defined on nodes in the groups. There is one based on the group id, and one based on the group name.',
        jsonSchemaExamples: ['group_ubuntu'],
      }),
    ),
  ),
  id: Schema.String.check(Schema.isUUID())
    .pipe(Schema.withDecodingDefault(Effect.succeed('{autogenerated}')))
    .annotate({
      description: 'Group id',
      jsonSchemaExamples: ['32d013f7-b6d8-46c8-99d3-016307fa66c0'],
    }),
  nodeIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'Node in the group',
        jsonSchemaExamples: ['109142a2-40eb-4e6d-84b4-7ebe3670474c'],
      }),
    ).annotate({ description: 'List of nodes in the group' }),
  ),
  properties: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.String.annotate({ description: 'Property name', jsonSchemaExamples: ['os'] }),
        value: Schema.Unknown.annotate({
          description: 'Property value (can be a string or JSON object)',
          jsonSchemaExamples: ['debian10'],
        }),
      }),
    ).annotate({ description: 'Group properties' }),
  ),
  query: Schema.Struct({
    composition: Schema.Literals(['and', 'or'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('and')))
      .annotate({
        description: 'Boolean operator to use between each  `where` criteria.',
        jsonSchemaExamples: ['and'],
      }),
    select: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('node'))).annotate({
      description:
        'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
    }),
    where: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          attribute: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Attribute to compare',
              jsonSchemaExamples: ['OS'],
            }),
          ),
          comparator: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Comparator to use',
              jsonSchemaExamples: ['eq'],
            }),
          ),
          objectType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of the object',
              jsonSchemaExamples: ['node'],
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Value to compare against',
              jsonSchemaExamples: ['Linux'],
            }),
          ),
        }),
      ).annotate({ description: 'List of criteria' }),
    ),
  }).annotate({ description: 'The criteria defining the group' }),
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GroupCategorySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Group category description',
      jsonSchemaExamples: ['Nodes by hardware provider'],
    }),
  ),
  id: Schema.String.check(Schema.isUUID())
    .pipe(Schema.withDecodingDefault(Effect.succeed('{autogenerated}')))
    .annotate({
      description: 'Group category id, only provide it when needed.',
      jsonSchemaExamples: ['32d013f7-b6d8-46c8-99d3-016307fa66c0'],
    }),
  name: Schema.String.annotate({
    description: 'Name of the group category',
    jsonSchemaExamples: ['Hardware groups'],
  }),
  parent: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The parent category of the groups',
    jsonSchemaExamples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
  }),
})

export type GroupCategory = Schema.Schema.Type<typeof GroupCategorySchema>

export const GroupCategoryUpdateSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Group category description',
      jsonSchemaExamples: ['Nodes by hardware provider'],
    }),
  ),
  name: Schema.String.annotate({
    description: 'Name of the group category',
    jsonSchemaExamples: ['Hardware groups'],
  }),
  parent: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The parent category of the groups',
    jsonSchemaExamples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
  }),
})

export type GroupCategoryUpdate = Schema.Schema.Type<typeof GroupCategoryUpdateSchema>

export const GroupNewSchema = Schema.Struct({
  category: Schema.String.check(Schema.isUUID()).annotate({
    description: "Id of the new group's category",
    jsonSchemaExamples: ['e17ecf6a-a9f2-44de-a97c-116d24d30ff4'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Group description',
      jsonSchemaExamples: ['Documentation for the group'],
    }),
  ),
  displayName: Schema.String.annotate({
    description: 'Name of the group',
    jsonSchemaExamples: ['Ubuntu 18.04 nodes'],
  }),
  dynamic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Should the group be dynamically refreshed (if not, it is a static group)',
  }),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Enable or disable the group',
  }),
  id: Schema.String.check(Schema.isUUID())
    .pipe(Schema.withDecodingDefault(Effect.succeed('{autogenerated}')))
    .annotate({
      description: 'Group id, only provide it when needed.',
      jsonSchemaExamples: ['32d013f7-b6d8-46c8-99d3-016307fa66c0'],
    }),
  properties: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.String.annotate({ description: 'Property name', jsonSchemaExamples: ['os'] }),
        value: Schema.Unknown.annotate({
          description: 'Property value (can be a string or JSON object)',
          jsonSchemaExamples: ['debian10'],
        }),
      }),
    ).annotate({ description: 'Group properties' }),
  ),
  query: Schema.Struct({
    composition: Schema.Literals(['and', 'or'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('and')))
      .annotate({
        description: 'Boolean operator to use between each  `where` criteria.',
        jsonSchemaExamples: ['and'],
      }),
    select: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('node'))).annotate({
      description:
        'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
    }),
    where: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          attribute: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Attribute to compare',
              jsonSchemaExamples: ['OS'],
            }),
          ),
          comparator: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Comparator to use',
              jsonSchemaExamples: ['eq'],
            }),
          ),
          objectType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of the object',
              jsonSchemaExamples: ['node'],
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Value to compare against',
              jsonSchemaExamples: ['Linux'],
            }),
          ),
        }),
      ).annotate({ description: 'List of criteria' }),
    ),
  }).annotate({
    description: 'The criteria defining the group. If not provided, the group will be empty.',
  }),
  source: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The id of the group the clone will be based onto. If this parameter if provided,  the new group will be a clone of this source. Other value will override values from the source.',
      jsonSchemaExamples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
    }),
  ),
})

export type GroupNew = Schema.Schema.Type<typeof GroupNewSchema>

export const GroupUpdateSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: "Id of the new group's category",
      jsonSchemaExamples: ['e17ecf6a-a9f2-44de-a97c-116d24d30ff4'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Group description',
      jsonSchemaExamples: ['Documentation for the group'],
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the group',
      jsonSchemaExamples: ['Ubuntu 18.04 nodes'],
    }),
  ),
  dynamic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Should the group be dynamically refreshed (if not, it is a static group)',
  }),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Enable or disable the group',
  }),
  query: Schema.Struct({
    composition: Schema.Literals(['and', 'or'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('and')))
      .annotate({
        description: 'Boolean operator to use between each  `where` criteria.',
        jsonSchemaExamples: ['and'],
      }),
    select: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('node'))).annotate({
      description:
        'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
    }),
    where: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          attribute: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Attribute to compare',
              jsonSchemaExamples: ['OS'],
            }),
          ),
          comparator: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Comparator to use',
              jsonSchemaExamples: ['eq'],
            }),
          ),
          objectType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of the object',
              jsonSchemaExamples: ['node'],
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Value to compare against',
              jsonSchemaExamples: ['Linux'],
            }),
          ),
        }),
      ).annotate({ description: 'List of criteria' }),
    ),
  }).annotate({
    description: 'The criteria defining the group. If not provided, the group will be empty.',
  }),
})

export type GroupUpdate = Schema.Schema.Type<typeof GroupUpdateSchema>

export const MethodParameterSchema = Schema.Struct({
  constraints: Schema.Struct({
    allow_empty_string: Schema.Boolean.annotate({
      description: 'can this parameter be empty ?',
      jsonSchemaExamples: [false],
    }),
    allow_whitespace_string: Schema.Boolean.annotate({
      description:
        'can this parameter allow trailling/ending spaces, or even a full whitespace string ?',
      jsonSchemaExamples: [true],
    }),
    max_length: Schema.Number.check(Schema.isInt()).annotate({
      description: 'maximum size of a parameter',
      jsonSchemaExamples: [250],
    }),
    min_length: Schema.Number.check(Schema.isInt()).annotate({
      description: 'minimal size of a parameter',
      jsonSchemaExamples: [5],
    }),
    not_regex: Schema.String.annotate({
      description: 'a regexp to invalidate this parameter',
      jsonSchemaExamples: ['^c.*'],
    }),
    regex: Schema.String.annotate({
      description: 'a regex to validate this parameter',
      jsonSchemaExamples: ['.*'],
    }),
    select: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['!='] })).annotate({
      description: 'List of items authorized for this parameter',
    }),
  }),
  description: Schema.String.annotate({
    description: 'description of this parameter',
    jsonSchemaExamples: ['Name of a package to install'],
  }),
  name: Schema.String.annotate({ description: 'Parameter name', jsonSchemaExamples: ['package'] }),
  typ: Schema.String.annotate({
    description:
      'Type of the parameter, probably just a string for now, but can be a dsc "HereString"',
    jsonSchemaExamples: ['test'],
  }),
})

export type MethodParameter = Schema.Schema.Type<typeof MethodParameterSchema>

export const MethodsSchema = Schema.Struct({
  agents: Schema.Array(
    Schema.String.annotate({ description: 'name of an agent', jsonSchemaExamples: ['dsc'] }),
  ).annotate({ description: 'List of agents compatible with this method' }),
  category: Schema.String.annotate({
    description: 'category of this technique',
    jsonSchemaExamples: ['user_techniques'],
  }),
  condition: Schema.Struct({
    parameter: Schema.optionalKey(
      Schema.String.annotate({
        description: 'id of the parameter used to generate condition',
        jsonSchemaExamples: ['package'],
      }),
    ),
    prefix: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Prefix used to generate condition',
        jsonSchemaExamples: ['package_present'],
      }),
    ),
  }).annotate({ description: 'condition generated by this method' }),
  deprecated: Schema.Struct({
    info: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Information notice about the deprecation, especially how to replace it',
        jsonSchemaExamples: ['titi'],
      }),
    ),
    replacedBy: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Id of the method replacing this method',
        jsonSchemaExamples: ['tutu'],
      }),
    ),
  }).annotate({ description: 'Is this method deprecated ?' }),
  desc: Schema.String.annotate({
    description: 'description of this method',
    jsonSchemaExamples: ['Enforce the presence of a package'],
  }),
  documentation: Schema.String.annotate({
    description: 'full documentation of this method',
    jsonSchemaExamples: ['toto'],
  }),
  id: Schema.String.annotate({ description: 'method id', jsonSchemaExamples: ['package_present'] }),
  name: Schema.String.annotate({
    description: 'method name',
    jsonSchemaExamples: ['Package present'],
  }),
  parameters: Schema.Array(MethodParameterSchema).annotate({
    description: 'Parameters for this technique',
  }),
  version: Schema.String.annotate({
    description: 'version of this technique',
    jsonSchemaExamples: ['1.0'],
  }),
}).annotate({ description: 'List of available generic methods' })

export type Methods = Schema.Schema.Type<typeof MethodsSchema>

export const OsSchema = Schema.Struct({
  fullName: Schema.String.annotate({
    description: 'The long description name of the os',
    jsonSchemaExamples: ['Debian GNU/Linux 9 (stretch)'],
  }),
  name: Schema.Literals([
    'debian',
    'kali',
    'ubuntu',
    'redhat',
    'centos',
    'fedora',
    'suse',
    'oracle',
    'scientific',
    'slackware',
    'xp',
    'vista',
    'seven',
    '10',
    '2000',
    '2003',
    '2008 r2',
    '2012',
    '2012 r2',
    '2016',
  ]).annotate({ description: 'For Linux, a distribution, for Windows, the commercial name' }),
  servicePack: Schema.optionalKey(
    Schema.String.annotate({ description: 'a service pack informationnal string' }),
  ),
  type: Schema.Literals(['linux', 'windows', 'solaris', 'aix', 'freebsd', 'unknown']),
  version: Schema.String.annotate({
    description: 'A string representation of the version',
    jsonSchemaExamples: [9.5],
  }),
})

export type Os = Schema.Schema.Type<typeof OsSchema>

export const TimezoneSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The standard name of the timezone',
    jsonSchemaExamples: ['CEST'],
  }),
  offset: Schema.String.annotate({
    description: 'Timezone offset compared to UTC, in +/-HHMM format',
    jsonSchemaExamples: [200],
  }),
}).annotate({ description: 'Timezone information of the node.' })

export type Timezone = Schema.Schema.Type<typeof TimezoneSchema>

export const NodeAddSchema = Schema.Array(
  Schema.Struct({
    agentKey: Schema.optionalKey(AgentKeySchema),
    hostname: Schema.String.annotate({
      description: 'The fully qualified name of the node',
      jsonSchemaExamples: ['my.node.hostname.local'],
    }),
    id: Schema.String.annotate({
      description: 'The Rudder node unique identifier in /opt/rudder/etc/uuid.hive',
      jsonSchemaExamples: ['378740d3-c4a9-4474-8485-478e7e52db52'],
    }),
    ipAddresses: Schema.Array(
      Schema.String.annotate({ jsonSchemaExamples: ['192.168.180.90'] }),
    ).annotate({ description: 'an array of IPs.' }),
    machineType: Schema.Literals([
      'vmware',
      'physical',
      'vm',
      'solariszone',
      'qemu',
      'xen',
      'aixlpar',
      'hyperv',
      'bsdjail',
    ]).annotate({ description: 'The kind of machine for the node (use vm for a generic VM)' }),
    os: OsSchema,
    policyMode: Schema.optionalKey(
      Schema.Literals(['enforce', 'audit']).annotate({
        description:
          'The policy mode for the node. Can only be specified when status=accepted. If not specified, the default (global) mode will be used',
      }),
    ),
    policyServerId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The policy server ID for that node. By default, "root"',
        jsonSchemaExamples: ['root'],
      }),
    ),
    properties: Schema.Array(
      Schema.Struct({
        name: Schema.String.annotate({
          description: 'Property name',
          jsonSchemaExamples: ['datacenter'],
        }),
        value: Schema.Unknown.annotate({
          description: 'Property value (can be a string or JSON object)',
          jsonSchemaExamples: ['AMS2'],
        }),
      }),
    ).annotate({
      description: 'Node properties (either set by user or filled by third party sources)',
    }),
    state: Schema.optionalKey(
      Schema.Literals([
        'enabled',
        'ignored',
        'empty-policies',
        'initializing',
        'preparing-eol',
      ]).annotate({
        description:
          'Node lifecycle state. Can only be specified when status=accepted. If not specified, enable is used',
      }),
    ),
    status: Schema.Literals(['accepted', 'pending']).annotate({
      description: 'Target status of the node',
    }),
    timezone: Schema.optionalKey(TimezoneSchema),
  }),
)

export type NodeAdd = Schema.Schema.Type<typeof NodeAddSchema>

export const NodeFullSchema = Schema.Struct({
  accounts: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'User present on the system',
        jsonSchemaExamples: ['root'],
      }),
    ).annotate({ description: 'User accounts declared in the node' }),
  ),
  architectureDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Information about CPU architecture (32/64 bits)',
      jsonSchemaExamples: ['x86_64'],
    }),
  ),
  bios: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'System provided description of the BIOS (long name)',
          jsonSchemaExamples: ['FIXME'],
        }),
      ),
      editor: Schema.optionalKey(
        Schema.String.annotate({
          description: 'BIOS editor',
          jsonSchemaExamples: ['innotek GmbH'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'BIOS name', jsonSchemaExamples: ['VirtualBox'] }),
      ),
      quantity: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of BIOS on the machine',
          jsonSchemaExamples: [1],
        }),
      ),
      releaseDate: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Release date of the BIOS',
          jsonSchemaExamples: ['2006-12-01 00:00:00+0000'],
        }),
      ),
      version: Schema.optionalKey(
        Schema.String.annotate({ description: 'BIOS version', jsonSchemaExamples: ['1.2.3'] }),
      ),
    }).annotate({ description: 'BIOS information' }),
  ),
  controllers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'System provided description of the controller' }),
        ),
        manufacturer: Schema.optionalKey(
          Schema.String.annotate({ description: 'Controller manufacturer' }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'Controller name' })),
        quantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Quantity of that controller',
            jsonSchemaExamples: [1],
          }),
        ),
        type: Schema.optionalKey(Schema.String.annotate({ description: 'Controller type' })),
      }),
    ).annotate({ description: 'Physical controller information' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human intended description of the node (not used)',
      jsonSchemaExamples: [''],
    }),
  ),
  environmentVariables: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Environment variable name',
            jsonSchemaExamples: ['LANG'],
          }),
        ),
        value: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Environment variable value',
            jsonSchemaExamples: ['en_US.UTF-8'],
          }),
        ),
      }),
    ).annotate({
      description: 'Environment variables defined on the node in the context of the agent',
    }),
  ),
  fileSystems: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'Description of the file system' }),
        ),
        fileCount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of files',
            jsonSchemaExamples: [1456],
          }),
        ),
        freeSpace: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Free space remaining',
            jsonSchemaExamples: [3487],
          }),
        ),
        mountPoint: Schema.optionalKey(
          Schema.String.annotate({ description: 'Mount point', jsonSchemaExamples: ['/srv'] }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Type of file system (`ext4`, `swap`, etc.)',
            jsonSchemaExamples: ['ext4'],
          }),
        ),
        totalSpace: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total space',
            jsonSchemaExamples: [208869],
          }),
        ),
      }),
    ).annotate({ description: 'File system declared on the node' }),
  ),
  hostname: Schema.String.annotate({
    description: 'Fully qualified name of the node',
    jsonSchemaExamples: ['node1.example.com'],
  }),
  id: Schema.String.annotate({
    description: 'Unique id of the node',
    jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
  }),
  ipAddresses: Schema.Array(
    Schema.String.annotate({
      description: 'IP of the node',
      jsonSchemaExamples: ['192.168.23.45'],
    }),
  ).annotate({ description: 'IP addresses of the node (IPv4 and IPv6)' }),
  lastInventoryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'Date and time of the latest generated inventory, if one is available (node time). Up to API v11, format was: "YYYY-MM-dd HH:mm"',
      jsonSchemaExamples: ['2020-02-29T10:11:32Z'],
    }),
  ),
  lastRunDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'Date and time of the latest run, if one is available (node time). Up to API v11, format was: "YYYY-MM-dd HH:mm"',
      jsonSchemaExamples: ['2020-02-29T14:48:28Z'],
    }),
  ),
  machine: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Rudder unique identifier for the machine' }),
      ),
      manufacturer: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Information about machine manufacturer',
          jsonSchemaExamples: ['innotek GmbH'],
        }),
      ),
      provider: Schema.optionalKey(
        Schema.String.annotate({
          description: 'In the case of VM, the VM technology',
          jsonSchemaExamples: ['vbox'],
        }),
      ),
      serialNumber: Schema.optionalKey(
        Schema.String.annotate({
          description: 'If available, a unique identifier provided by the machine',
          jsonSchemaExamples: ['ece12459-2b90-49c9-ab1e-72e38f797421'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literals(['Physical', 'Virtual']).annotate({
          description: 'Type of the machine',
          jsonSchemaExamples: ['Virtual'],
        }),
      ),
    }).annotate({ description: 'Information about the underlying machine' }),
  ),
  managementTechnology: Schema.Array(
    Schema.StructWithRest(
      Schema.Struct({
        capabilities: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({
              description:
                'Special capacities of the agent, like parsing xml or yaml, support of advanced acl, etc.',
              jsonSchemaExamples: ['xml'],
            }),
          ).annotate({ description: 'List of agent capabilities' }),
        ),
        name: Schema.String.annotate({ description: 'Agent name', jsonSchemaExamples: ['Rudder'] }),
        nodeKind: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'kind of node for the management engine, like `root`, `relay`, `node`, `root-component`',
            jsonSchemaExamples: ['node'],
          }),
        ),
        rootComponents: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({
              description: 'A role that node fulfills in management technology',
              jsonSchemaExamples: ['rudder-db'],
            }),
          ).annotate({ description: 'Roles fulfilled by the agent' }),
        ),
        version: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Agent version',
            jsonSchemaExamples: ['6.0.3.release-1.EL.7'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => ['value'].every((key) => key in input))),
  ).annotate({ description: 'Management agents running on the node' }),
  managementTechnologyDetails: Schema.optionalKey(
    Schema.Struct({
      cfengineKeys: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Certificate (or public key for <6.0 agents) used by the agent',
            jsonSchemaExamples: [
              '-----BEGIN CERTIFICATE-----\\nMIIFqDCC[...]3tALNn\\n-----END CERTIFICATE-----',
            ],
          }),
        ).annotate({ description: 'Certificates used by the agent' }),
      ),
      cfengineUser: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Local user account used by the agent',
          jsonSchemaExamples: ['root'],
        }),
      ),
    }).annotate({ description: 'Additional information about management technology' }),
  ),
  memories: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        capacity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Size of modules',
            jsonSchemaExamples: [2],
          }),
        ),
        caption: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Manufacturer provided information about the module',
          }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'System provided description' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Name of the memory slot or memory module' }),
        ),
        quantity: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Number of modules in that slot',
            jsonSchemaExamples: [1],
          }),
        ),
        serialNumber: Schema.optionalKey(
          Schema.String.annotate({ description: 'Serial number of the module' }),
        ),
        slotNumber: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Slot number',
            jsonSchemaExamples: [3],
          }),
        ),
        speed: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Memory speed (frequency)',
            jsonSchemaExamples: [1066],
          }),
        ),
        type: Schema.optionalKey(Schema.String.annotate({ description: 'Memory slot type' })),
      }).annotate({ description: 'Memory slots' }),
    ).annotate({ description: 'Memory slots' }),
  ),
  networkInterfaces: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        dhcpServer: Schema.optionalKey(
          Schema.String.annotate({
            description: 'DHCP server managing that network interface',
            jsonSchemaExamples: ['192.168.34.5'],
          }),
        ),
        ipAddresses: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({
              description: 'IP address',
              jsonSchemaExamples: ['192.168.76.4'],
            }),
          ).annotate({ description: 'IP addresses of the network interface' }),
        ),
        macAddress: Schema.optionalKey(
          Schema.String.annotate({
            description: 'MAC address of the network interface',
            jsonSchemaExamples: ['08:00:27:6f:5c:14'],
          }),
        ),
        mask: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({
              description: 'Network interface mask',
              jsonSchemaExamples: ['255.255.255.0'],
            }),
          ),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Interface name (for ex "eth0")',
            jsonSchemaExamples: ['eth0'],
          }),
        ),
        speed: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Information about synchronization speed',
            jsonSchemaExamples: ['1000'],
          }),
        ),
        status: Schema.optionalKey(
          Schema.String.annotate({
            description: 'network interface status (enabled or not, up or down)',
            jsonSchemaExamples: ['Up'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Information about the type of network interface',
            jsonSchemaExamples: ['ethernet'],
          }),
        ),
      }),
    ).annotate({
      description: 'Detailed information about registered network interfaces on the node',
    }),
  ),
  os: Schema.optionalKey(
    Schema.Struct({
      fullName: Schema.String.annotate({
        description: 'Full operating system name',
        jsonSchemaExamples: ['CentOS Linux release 7.6.1810 (Core)'],
      }),
      kernelVersion: Schema.String.annotate({
        description: 'Version of the OS kernel',
        jsonSchemaExamples: ['3.10.0-957.1.3.el7.x86_64'],
      }),
      name: Schema.String.annotate({
        description: 'Operating system name (distribution on Linux, etc.)',
        jsonSchemaExamples: ['Centos'],
      }),
      servicePack: Schema.optionalKey(
        Schema.String.annotate({
          description: 'If relevant, the service pack of the OS',
          jsonSchemaExamples: ['3'],
        }),
      ),
      type: Schema.Literals(['Windows', 'Linux', 'AIX', 'FreeBSD']).annotate({
        description: 'Family of the OS',
        jsonSchemaExamples: ['Linux'],
      }),
      version: Schema.String.annotate({
        description: 'OS version',
        jsonSchemaExamples: ['7.6.1810'],
      }),
    }).annotate({ description: 'Information about the operating system' }),
  ),
  policyMode: Schema.optionalKey(
    Schema.Literals(['enforce', 'audit', 'default']).annotate({
      description: 'Rudder policy mode for the node (`default` follows the global configuration)',
      jsonSchemaExamples: ['audit'],
    }),
  ),
  policyServerId: Schema.String.annotate({
    description: 'Rudder policy server managing the node',
    jsonSchemaExamples: ['root'],
  }),
  ports: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'System provided description of the port' }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'Port name' })),
        quantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Quantity of similar ports',
            jsonSchemaExamples: [1],
          }),
        ),
        type: Schema.optionalKey(Schema.String.annotate({ description: 'Port type' })),
      }),
    ).annotate({ description: 'Physical port information objects' }),
  ),
  processes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        cpuUsage: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'CPU used by the process (at inventory time)',
            jsonSchemaExamples: [1],
          }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'System provided description about the process' }),
        ),
        memory: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({
            description: 'Memory allocated to the process (at inventory time)',
            jsonSchemaExamples: [0.4000000059604645],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Process name',
            jsonSchemaExamples: ['/usr/sbin/httpd -DFOREGROUND'],
          }),
        ),
        pid: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'PID of the process',
            jsonSchemaExamples: [3576],
          }),
        ),
        started: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description: 'Started date and time of the process',
            jsonSchemaExamples: ['2020-02-29 00:24'],
          }),
        ),
        tty: Schema.optionalKey(
          Schema.String.annotate({
            description: 'TTY to which the process is',
            jsonSchemaExamples: ['?'],
          }),
        ),
        user: Schema.optionalKey(
          Schema.String.annotate({
            description: 'User account who started the process',
            jsonSchemaExamples: ['apache'],
          }),
        ),
        virtualMemory: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Virtual memory allocated to the process (at inventory time)',
            jsonSchemaExamples: [4380],
          }),
        ),
      }).annotate({ description: 'Process information' }),
    ).annotate({ description: 'Process running (at inventory time)' }),
  ),
  processors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        arch: Schema.optionalKey(
          Schema.String.annotate({ description: 'CPU architecture', jsonSchemaExamples: ['i386'] }),
        ),
        core: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of core for that CPU',
            jsonSchemaExamples: [1],
          }),
        ),
        cpuid: Schema.optionalKey(Schema.String.annotate({ description: 'Identifier of the CPU' })),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'System provided description of the CPU' }),
        ),
        externalClock: Schema.optionalKey(
          Schema.String.annotate({ description: 'External clock used by the CPU' }),
        ),
        familyName: Schema.optionalKey(Schema.String.annotate({ description: 'CPU family' })),
        manufacturer: Schema.optionalKey(
          Schema.String.annotate({
            description: 'CPU manufacturer',
            jsonSchemaExamples: ['Intel'],
          }),
        ),
        model: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'CPU model',
            jsonSchemaExamples: [158],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'CPU name',
            jsonSchemaExamples: ['Intel(R) Core(TM) i7-7700HQ CPU @ 2.80GHz'],
          }),
        ),
        quantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of CPU with these features',
            jsonSchemaExamples: [1],
          }),
        ),
        speed: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Speed (frequency) of the CPU',
            jsonSchemaExamples: [2800],
          }),
        ),
        stepping: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Stepping or power management information',
            jsonSchemaExamples: [9],
          }),
        ),
        thread: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of thread by core for the CPU',
            jsonSchemaExamples: [1],
          }),
        ),
      }),
    ).annotate({ description: 'CPU information' }),
  ),
  properties: Schema.Array(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'Property name',
        jsonSchemaExamples: ['datacenter'],
      }),
      value: Schema.Unknown.annotate({
        description: 'Property value (can be a string or JSON object)',
        jsonSchemaExamples: ['AMS2'],
      }),
    }),
  ).annotate({
    description: 'Node properties (either set by user or filled by third party sources)',
  }),
  ram: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Size of RAM in MB' }),
  ),
  slots: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'System provided description of the slots' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Slot name or identifier' }),
        ),
        quantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Quantity of similar slots',
          }),
        ),
        status: Schema.optionalKey(
          Schema.String.annotate({ description: 'Slot status (used, powered, etc)' }),
        ),
      }),
    ).annotate({ description: 'Physical extension slot information' }),
  ),
  software: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A description of the software',
            jsonSchemaExamples: ['A library for getting files from web servers'],
          }),
        ),
        editor: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Editor of the software',
            jsonSchemaExamples: ['CentOS'],
          }),
        ),
        license: Schema.optionalKey(
          Schema.Struct({
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'License description' }),
            ),
            expirationDate: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: 'License expiration date' }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'License name' })),
            oem: Schema.optionalKey(
              Schema.String.annotate({ description: 'Is this an OEM license (and information)' }),
            ),
            productId: Schema.optionalKey(
              Schema.String.annotate({ description: 'License product identifier' }),
            ),
            productKey: Schema.optionalKey(Schema.String.annotate({ description: 'License key' })),
          }).annotate({ description: 'Information about the license' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Name of the software (as reported by the node)',
            jsonSchemaExamples: ['libcurl'],
          }),
        ),
        releaseDate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'Release date of the software' }),
        ),
        version: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Version of the software',
            jsonSchemaExamples: ['7.29.0-54.el7_7.2'],
          }),
        ),
      }),
    ).annotate({ description: 'Software installed on the node (can have thousands items)' }),
  ),
  softwareUpdate: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        arch: Schema.optionalKey(
          Schema.String.annotate({ description: 'CPU architecture of the update' }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'details about the content of the update, if available',
          }),
        ),
        from: Schema.optionalKey(
          Schema.String.annotate({ description: 'tool that discovered that update' }),
        ),
        ids: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({
              description:
                'Related identifiers, can be CVE number, vendor-specific advisory (RHSA, etc.)',
            }),
          ),
        ),
        kind: Schema.optionalKey(
          Schema.Literals(['none', 'security', 'defect', 'enhancement', 'other']).annotate({
            description: 'if available, kind of patch provided by that update, else none',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'name of software that can be updated' }),
        ),
        severity: Schema.optionalKey(
          Schema.Literals(['critical', 'high', 'moderate', 'low', 'other']).annotate({
            description: 'if available, the severity of the update',
          }),
        ),
        source: Schema.optionalKey(
          Schema.String.annotate({
            description: 'information about the source providing that update',
          }),
        ),
        version: Schema.optionalKey(
          Schema.String.annotate({ description: 'available version for software' }),
        ),
      }),
    ).annotate({ description: 'Software that can be updated on that machine' }),
  ),
  sound: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'System provided description of the sound card' }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'Sound card name' })),
        quantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Quantity of similar sound cards',
            jsonSchemaExamples: [1],
          }),
        ),
      }),
    ).annotate({ description: 'Sound card information' }),
  ),
  status: Schema.Literals(['pending', 'accepted', 'deleted']).annotate({
    description: 'Status of the node',
    jsonSchemaExamples: ['accepted'],
  }),
  storage: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'System provided information about the storage' }),
        ),
        firmware: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Storage firmware information',
            jsonSchemaExamples: ['10'],
          }),
        ),
        manufacturer: Schema.optionalKey(
          Schema.String.annotate({ description: 'Storage manufacturer' }),
        ),
        model: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Storage model',
            jsonSchemaExamples: ['VBOXHARDDISK'],
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Storage name', jsonSchemaExamples: ['sda'] }),
        ),
        quantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Quantity of similar storage',
            jsonSchemaExamples: [1],
          }),
        ),
        serialNumber: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Storage serial number',
            jsonSchemaExamples: ['000a1954'],
          }),
        ),
        size: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Storage size in MB',
            jsonSchemaExamples: [85899],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: 'Storage type', jsonSchemaExamples: ['disk'] }),
        ),
      }),
    ).annotate({ description: 'Storage (disks) information objects' }),
  ),
  timezone: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.String.annotate({ description: 'Timezone name', jsonSchemaExamples: ['UTC'] }),
        offset: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Timezone offset to UTC',
            jsonSchemaExamples: ['+0000'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => ['value'].every((key) => key in input))),
  ),
  videos: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        chipset: Schema.optionalKey(
          Schema.String.annotate({ description: 'information about video card chipset' }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'System provided description for that video card',
          }),
        ),
        memory: Schema.optionalKey(
          Schema.String.annotate({ description: 'Quantity of memory for that video card' }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'Video card name' })),
        quantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Quantity of similar video cards',
            jsonSchemaExamples: [1],
          }),
        ),
        resolution: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Resolution used by that video card at inventory time',
          }),
        ),
      }),
    ).annotate({ description: 'Video card information' }),
  ),
  virtualMachines: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'System provided description of the hosted virtual machine',
          }),
        ),
        memory: Schema.optionalKey(
          Schema.String.annotate({ description: 'Memory allocated to the hosted virtual machine' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Name of the hosted virtual machine' }),
        ),
        owner: Schema.optionalKey(
          Schema.String.annotate({ description: 'Owner of the hosted virtual machine' }),
        ),
        status: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Status (up, starting, etc) of the hosted virtual machine',
          }),
        ),
        subsystem: Schema.optionalKey(
          Schema.String.annotate({ description: 'Technology of the hosted virtual machine' }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: 'Type of the hosted virtual machine' }),
        ),
        uuid: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Unique identifier of the hosted virtual machine',
          }),
        ),
        vcpu: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Number of virtual CPU allocated to the hosted virtual machine',
          }),
        ),
      }),
    ).annotate({ description: 'Hosted virtual machine information' }),
  ),
})

export type NodeFull = Schema.Schema.Type<typeof NodeFullSchema>

export const NodeInheritedPropertiesSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique id of the node',
    jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
  }),
  properties: Schema.Array(
    Schema.Struct({
      hierarchy: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'in the case of a group, its identifier',
                jsonSchemaExamples: ['9180b869-08a3-4173-9dd4-ab68f227e76c'],
              }),
            ),
            kind: Schema.Literals(['global', 'group']).annotate({
              description: "The kind of object from which the property's value is inherited",
              jsonSchemaExamples: ['global'],
            }),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'in the case of a group, its name',
                jsonSchemaExamples: ['all centos7'],
              }),
            ),
            value: Schema.String.annotate({
              description:
                'a string representation of the value. If it was a json value, it will be escaped.',
              jsonSchemaExamples: ['{"array":[1,2],"object":{"parent":"value"},"string":"parent"}'],
            }),
          }),
        ).annotate({
          description:
            'A description of the inheritance hierarchy for that property, with most direct parent at head and oldest one at tail',
        }),
      ),
      name: Schema.String.annotate({
        description: 'Property name',
        jsonSchemaExamples: ['datacenter'],
      }),
      origval: Schema.optionalKey(
        Schema.Unknown.annotate({
          description:
            'The original value (ie, before overriding and inheritance resolution) for that node',
          jsonSchemaExamples: ['AMS2'],
        }),
      ),
      provider: Schema.optionalKey(
        Schema.Literals(['inherited', 'overridden', 'plugin name like datasources']).annotate({
          description: 'Property provider (if the property is not a simple node property)',
        }),
      ),
      value: Schema.Unknown.annotate({
        description:
          'Resolved (ie, with inheritance and overriding done) property value (can be a string or JSON object)',
        jsonSchemaExamples: ['AMS2'],
      }),
    }),
  ).annotate({
    description: 'Node properties (either set by user or filled by third party sources)',
  }),
})

export type NodeInheritedProperties = Schema.Schema.Type<typeof NodeInheritedPropertiesSchema>

export const NodeSettingsSchema = Schema.Struct({
  agentKey: Schema.optionalKey(AgentKeySchema),
  policyMode: Schema.optionalKey(
    Schema.Literals(['audit', 'enforce', 'default']).annotate({
      description:
        'In which mode the node will apply its configuration policy. Use `default` to use the global mode.',
      jsonSchemaExamples: ['audit'],
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.String.annotate({
          description: 'Property name',
          jsonSchemaExamples: ['datacenter'],
        }),
        value: Schema.Unknown.annotate({
          description: 'Property value (can be a string or JSON object)',
          jsonSchemaExamples: ['AMS2'],
        }),
      }),
    ),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'enabled',
      'ignored',
      'empty-policies',
      'initializing',
      'preparing-eol',
    ]).annotate({
      description:
        'The node life cycle state. See [dedicated doc](https://docs.rudder.io/reference/current/usage/advanced_node_management.html#node-lifecycle) for more information.',
      jsonSchemaExamples: ['enabled'],
    }),
  ),
})

export type NodeSettings = Schema.Schema.Type<typeof NodeSettingsSchema>

export const ParameterSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the parameter',
      jsonSchemaExamples: ['Default inform message put in footer of managed files by Rudder'],
    }),
  ),
  id: Schema.String.annotate({
    description: 'Name of the parameter',
    jsonSchemaExamples: ['rudder_file_edit_footer'],
  }),
  overridable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is the global parameter overridable by node',
      jsonSchemaExamples: [false],
    }),
  ),
  value: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Value of the parameter',
      jsonSchemaExamples: ['### End of file managed by Rudder ###'],
    }),
  ),
})

export type Parameter = Schema.Schema.Type<typeof ParameterSchema>

export const RuleTargetSchema = Schema.Literals([
  'special:all',
  'special:all_exceptPolicyServers',
  'special:all_policyServers',
  'policyServer:${policyServerId}',
  'group:${nodeGroupId}',
]).annotate({
  description: 'Node and special groups targeted by that rule',
  jsonSchemaExamples: ['policyServer:root'],
})

export type RuleTarget = Schema.Schema.Type<typeof RuleTargetSchema>

export const RuleTargetsSchema = Schema.Array(
  Schema.Struct({
    exclude: Schema.Struct({ or: Schema.optionalKey(Schema.Array(RuleTargetSchema)) }).annotate({
      description: 'list of groups to exclude from rule application',
    }),
    include: Schema.Struct({ or: Schema.optionalKey(Schema.Array(RuleTargetSchema)) }).annotate({
      description: 'list of groups to include in rule application',
    }),
  }).annotate({
    jsonSchemaExamples: [
      {
        exclude: { or: ['policyServer:root', 'group:cd377524-808b-4b42-8724-6ef308efeac7'] },
        include: { or: ['special:all'] },
      },
    ],
  }),
).annotate({ description: 'Node and special groups targeted by that rule' })

export type RuleTargets = Schema.Schema.Type<typeof RuleTargetsSchema>

export const RuleSchema = Schema.Struct({
  directives: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Directive id' })).annotate({
      description: 'Directives linked to the rule',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rule name', jsonSchemaExamples: ['Security policy'] }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is the rule enabled', jsonSchemaExamples: [true] }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Rule id',
      jsonSchemaExamples: ['0c1713ae-cb9d-4f7b-abda-ca38c5d643ea'],
    }),
  ),
  longDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Rule documentation',
      jsonSchemaExamples: [
        'This rules should be applied to all Linux nodes required basic hardening',
      ],
    }),
  ),
  shortDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'One line rule description',
      jsonSchemaExamples: ['Baseline applying CIS guidelines'],
    }),
  ),
  system: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true it is an internal Rudder rule',
      jsonSchemaExamples: [false],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Value of the `name` key',
            jsonSchemaExamples: ['value'],
          }),
        ),
      }).annotate({ jsonSchemaExamples: [{ customer: 'MyCompany' }] }),
    ),
  ),
  targets: Schema.optionalKey(RuleTargetsSchema),
})

export type Rule = Schema.Schema.Type<typeof RuleSchema>

export const RuleCategorySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Rules category description',
      jsonSchemaExamples: ['Baseline applying CIS guidelines'],
    }),
  ),
  id: Schema.String.check(Schema.isUUID())
    .pipe(Schema.withDecodingDefault(Effect.succeed('{autogenerated}')))
    .annotate({
      description: 'Rule category id, only provide it when needed.',
      jsonSchemaExamples: ['32d013f7-b6d8-46c8-99d3-016307fa66c0'],
    }),
  name: Schema.String.annotate({
    description: 'Name of the rule category',
    jsonSchemaExamples: ['Security policies'],
  }),
  parent: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The parent category of the rules',
    jsonSchemaExamples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
  }),
})

export type RuleCategory = Schema.Schema.Type<typeof RuleCategorySchema>

export const RuleCategoryUpdateSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Rules category description',
      jsonSchemaExamples: ['Baseline applying CIS guidelines'],
    }),
  ),
  name: Schema.String.annotate({
    description: 'Name of the rule category',
    jsonSchemaExamples: ['Security policies'],
  }),
  parent: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The parent category of the rules',
    jsonSchemaExamples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
  }),
})

export type RuleCategoryUpdate = Schema.Schema.Type<typeof RuleCategoryUpdateSchema>

export const RuleNewSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The parent category id. If provided, the new rule will be in this parent category',
      jsonSchemaExamples: ['38e0c6ea-917f-47b8-82e0-e6a1d3dd62ca'],
    }),
  ),
  directives: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Directive id' })).annotate({
      description: 'Directives linked to the rule',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rule name', jsonSchemaExamples: ['Security policy'] }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is the rule enabled', jsonSchemaExamples: [true] }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Rule id',
      jsonSchemaExamples: ['0c1713ae-cb9d-4f7b-abda-ca38c5d643ea'],
    }),
  ),
  longDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Rule documentation',
      jsonSchemaExamples: [
        'This rules should be applied to all Linux nodes required basic hardening',
      ],
    }),
  ),
  shortDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'One line rule description',
      jsonSchemaExamples: ['Baseline applying CIS guidelines'],
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The id of the rule the clone will be based onto. If this parameter if provided, the new rule will be a clone of this source. Other value will override values from the source.',
      jsonSchemaExamples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
    }),
  ),
  system: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true it is an internal Rudder rule',
      jsonSchemaExamples: [false],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Value of the `name` key',
            jsonSchemaExamples: ['value'],
          }),
        ),
      }).annotate({ jsonSchemaExamples: [{ customer: 'MyCompany' }] }),
    ),
  ),
  targets: Schema.optionalKey(RuleTargetsSchema),
})

export type RuleNew = Schema.Schema.Type<typeof RuleNewSchema>

export const RuleWithCategorySchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The parent category id.',
      jsonSchemaExamples: ['38e0c6ea-917f-47b8-82e0-e6a1d3dd62ca'],
    }),
  ),
  directives: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Directive id' })).annotate({
      description: 'Directives linked to the rule',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rule name', jsonSchemaExamples: ['Security policy'] }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is the rule enabled', jsonSchemaExamples: [true] }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Rule id',
      jsonSchemaExamples: ['0c1713ae-cb9d-4f7b-abda-ca38c5d643ea'],
    }),
  ),
  longDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Rule documentation',
      jsonSchemaExamples: [
        'This rules should be applied to all Linux nodes required basic hardening',
      ],
    }),
  ),
  shortDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'One line rule description',
      jsonSchemaExamples: ['Baseline applying CIS guidelines'],
    }),
  ),
  system: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true it is an internal Rudder rule',
      jsonSchemaExamples: [false],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Value of the `name` key',
            jsonSchemaExamples: ['value'],
          }),
        ),
      }).annotate({ jsonSchemaExamples: [{ customer: 'MyCompany' }] }),
    ),
  ),
  targets: Schema.optionalKey(RuleTargetsSchema),
})

export type RuleWithCategory = Schema.Schema.Type<typeof RuleWithCategorySchema>

export const SecretsSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the secret to identify it more easily',
      jsonSchemaExamples: ['Password of my super secret user account'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the secret used as a reference on the value',
      jsonSchemaExamples: ['secret-password'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value of the secret it will not be exposed in the interface',
      jsonSchemaExamples: ['nj-k;EO32!kFWewn2Nk,u'],
    }),
  ),
})

export type Secrets = Schema.Schema.Type<typeof SecretsSchema>

export const TechniquesSchema = Schema.Array(EditorTechniqueSchema)

export type Techniques = Schema.Schema.Type<typeof TechniquesSchema>

export const TechniquesResourcesSchema = Schema.Array(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: "Resource's name",
        jsonSchemaExamples: ['apply-policy.robot'],
      }),
    ),
    state: Schema.optionalKey(
      Schema.String.annotate({
        description: 'State of the resource',
        jsonSchemaExamples: ['untouched'],
      }),
    ),
  }),
)

export type TechniquesResources = Schema.Schema.Type<typeof TechniquesResourcesSchema>

export const TechniquesRevisionsSchema = Schema.Array(
  Schema.Struct({
    author: Schema.String.annotate({
      description: "Commit's author",
      jsonSchemaExamples: ['admin'],
    }),
    date: Schema.String.annotate({
      description: "Commit's date",
      jsonSchemaExamples: ['2022-06-14T16:20:40+02:00'],
    }),
    message: Schema.String.annotate({
      description: "Commit's message",
      jsonSchemaExamples: ['Committing technique bar'],
    }),
    revision: Schema.String.annotate({
      description: 'Revision ID',
      jsonSchemaExamples: ['6faf7e9c47f2c3a41784598b5acf2883bd4e1e08'],
    }),
  }),
)

export type TechniquesRevisions = Schema.Schema.Type<typeof TechniquesRevisionsSchema>

export const TechniquesVersionsSchema = Schema.Array(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Technique name' })),
    versions: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ description: 'Technique version' })).annotate({
        description: 'Available versions for this technique',
      }),
    ),
  }).annotate({ jsonSchemaExamples: [{ name: 'userManagement', version: ['1.0', '1.2', '3.0'] }] }),
)

export type TechniquesVersions = Schema.Schema.Type<typeof TechniquesVersionsSchema>

export const UsersSchema = Schema.Struct({
  isPreHahed: Schema.optionalKey(
    Schema.Literals([false, true]).annotate({
      description:
        'If you want to provide hashed password set this property to `true` otherwise we will hash the plain password and store the hash',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'this password will be hashed for you if the `isPreHashed` is set on false',
      jsonSchemaExamples: ['passwdWillBeStoredHashed'],
    }),
  ),
  role: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['user'] })).annotate({
      description: "Defined user's permissions",
    }),
  ),
  username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['John Doe'] })),
})

export type Users = Schema.Schema.Type<typeof UsersSchema>

export const ValidatedUserSchema = Schema.Struct({
  isValidated: Schema.Boolean.annotate({
    description: "whether the user's actions generate chanque-request or not",
  }),
  userExists: Schema.Boolean.annotate({ description: 'whether the user exists in file or not' }),
  username: Schema.String.annotate({ jsonSchemaExamples: ['John Do'] }),
}).annotate({ description: 'list of users with their workflow settings' })

export type ValidatedUser = Schema.Schema.Type<typeof ValidatedUserSchema>

export const ArchiveKindParamsSchema = Schema.Literals([
  'full',
  'groups',
  'rules',
  'directives',
  'parameters',
]).annotate({ jsonSchemaExamples: ['full'] })
export const ChangeRequestIdParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
  .annotate({ description: 'Change request id', jsonSchemaExamples: [37] })
export const ComplianceLevelParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
  .annotate({ jsonSchemaExamples: [4] })
export const CompliancePercentPrecisionParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(2)))
  .annotate({ jsonSchemaExamples: [0] })
export const DatasourceIdParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['test-data-source'],
})
export const DirectiveIdParamsSchema = Schema.String.check(Schema.isUUID()).annotate({
  jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
})
export const GroupCategoryIdParamsSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'Group category id',
  jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
})
export const GroupIdParamsSchema = Schema.String.check(Schema.isUUID()).annotate({
  jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
})
export const IncludeParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('default')),
).annotate({ jsonSchemaExamples: ['minimal'] })
export const NodeCompositionParamsSchema = Schema.Literals(['and', 'or'])
  .pipe(Schema.withDecodingDefaultType(Effect.succeed('and')))
  .annotate({ jsonSchemaExamples: ['and'] })
export const NodeDeleteModeParamsSchema = Schema.Literals(['move', 'erase'])
  .pipe(Schema.withDecodingDefaultType(Effect.succeed('move')))
  .annotate({ jsonSchemaExamples: ['move'] })
export const NodeIdParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
})
export const NodeIdsParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('default')),
).annotate({ jsonSchemaExamples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'] })
export const NodeSelectParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('node')),
)
export const ParameterIdParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['rudder_file_edit_header'],
})
export const RuleCategoryIdParamsSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'Rule category id',
  jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
})
export const RuleIdParamsSchema = Schema.String.check(Schema.isUUID()).annotate({
  jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
})
export const SecretNameParamsSchema = Schema.String
export const SettingAllowedNetworksParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
})
export const SettingIdParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['global_policy_mode'],
})
export const TechniqueIdParamsSchema = Schema.String.annotate({
  description: 'Technique ID',
  jsonSchemaExamples: ['userManagement'],
})
export const TechniqueVersionParamsSchema = Schema.String.annotate({
  description: 'Technique version',
  jsonSchemaExamples: ['6.0'],
})
export const UsernameParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['JaneDoe'] })

export const APITokensSecurityScheme = {
  description:
    'Apart for the status API, authenticating is mandatory for every request, as sensitive information like inventories or configuration rules may get exposed. It is done using a dedicated API Account, than can be created in the web interface on the \'API Accounts\' page located inside the Administration part.\n\n![API Tokens settings](assets/APISettings.png "API Tokens settings")\n\nAPI Accounts are not linked to standard user accounts, and currently give full administrative privileges: they must be secured adequately. Once you have created an API account, you get a token that will be needed to authenticate every request. This token is the API equivalent of a password, and must be secured just like a password would be.\n\nOn any call to the API, you will need to add a **X-API-Token** header to your request to authenticate:\n\n\n    curl --request GET --header "X-API-Token: yourToken" https://rudder.example.com/rudder/api/latest/rules\n\n\nIf you perform any action (creation, update, deletion) using the API, the event log generated will record the API account as the user.',
  in: 'header',
  name: 'X-API-Token',
  type: 'apiKey',
}

export const AgentOutputResponse = {
  content: {
    'text/plain': {
      schema: Schema.String.annotate({
        jsonSchemaExamples: [
          'Start execution with config [20200218-112602-11ce4f64]\nHostname        M| State         Technique                 Component                 Key                Message 192.168.210.5   E| compliant     Common                    ncf Initialization                           Configuration library initialization was correct 192.168.210.5   E| compliant     Common                    Update                                       Policy and configuration library are already up to date. No action required. [...]\n## Summary ##################################################################### 90 components verified in 15 directives\n  => 62 components in Enforce mode\n      -> 48 compliant\n      -> 13 not-applicable\n      -> 1 error\n  => 28 components in Audit mode\n      -> 15 compliant\n      -> 3 not-applicable\n      -> 10 non-compliant\nExecution time: 8.89s ################################################################################',
        ],
      }),
    },
  },
  description: 'Agent output',
}

export const getApiChangeRequestsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listChangeRequests').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({ rules: Schema.Array(ChangeRequestSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getArchivesExportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      rules: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Unknown)),
        ),
      ),
      directives: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Unknown)),
        ),
      ),
      techniques: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Unknown)),
        ),
      ),
      groups: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Unknown)),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['all (default)', 'none', 'directives', 'techniques', 'groups']),
            ),
          ),
        ),
      ),
    }),
  ),
})

export const postArchivesImportHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      archive: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            'The ZIP archive file containing policies in a conventional layout and serialization format',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('import').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ archiveImported: Schema.optionalKey(Schema.Boolean) }).annotate({
        description: 'Details about archive import process',
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getBrandingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getBrandingConf').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ branding: BrandingConfSchema }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postBrandingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BrandingConfSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('updateBRandingConf').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({ branding: BrandingConfSchema }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postBrandingReloadHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getBrandingConf').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ branding: BrandingConfSchema }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getChangeRequestsChangeRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      changeRequestId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ description: 'Change request id', jsonSchemaExamples: [37] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('changeRequestDetails').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({ rules: Schema.Array(ChangeRequestSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postChangeRequestsChangeRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      changeRequestId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ description: 'Change request id', jsonSchemaExamples: [37] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Change request description' }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Change request name' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('updateChangeRequest').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({ rules: Schema.Array(ChangeRequestSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const deleteChangeRequestsChangeRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      changeRequestId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ description: 'Change request id', jsonSchemaExamples: [37] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('declineChangeRequest').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({ rules: Schema.Array(ChangeRequestSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postChangeRequestsChangeRequestIdAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      changeRequestId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({ description: 'Change request id', jsonSchemaExamples: [37] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Literals(['pending deployment', 'deployed']).annotate({
          description: 'New status of the change request',
          jsonSchemaExamples: ['deployed'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('acceptChangeRequest').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({ rules: Schema.Array(ChangeRequestSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getComplianceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      precision: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2)))
        .annotate({ jsonSchemaExamples: [0] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getGlobalCompliance').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({
        globalCompliance: Schema.Struct({
          compliance: Schema.Number.annotate({
            description: 'Global compliance level (`-1` when no policies are defined)',
            jsonSchemaExamples: [57],
          }),
          complianceDetails: Schema.optionalKey(
            Schema.Struct({
              error: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1.32] }),
              ),
              noReport: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [36.18] }),
              ),
              successAlreadyOK: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [48.68] }),
              ),
              successNotApplicable: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [5.92] }),
              ),
              successRepaired: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2.63] }),
              ),
              unexpectedMissingComponent: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2.63] }),
              ),
              unexpectedUnknownComponent: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2.63] }),
              ),
            }),
          ),
        }),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
        jsonSchemaExamples: ['success'],
      }),
    }),
  ),
})

export const getComplianceNodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      level: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [4] }),
      precision: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2)))
        .annotate({ jsonSchemaExamples: [0] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getNodesCompliance').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({
        nodes: Schema.Array(
          Schema.Struct({
            compliance: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Rule compliance level', jsonSchemaExamples: [57.43] }),
            complianceDetails: Schema.Struct({
              error: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1.32] }),
              ),
              noReport: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [36.18] }),
              ),
              successAlreadyOK: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [48.68] }),
              ),
              successNotApplicable: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [5.92] }),
              ),
              successRepaired: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2.63] }),
              ),
              unexpectedMissingComponent: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2.63] }),
              ),
              unexpectedUnknownComponent: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2.63] }),
              ),
            }),
            id: Schema.String.check(Schema.isUUID()).annotate({
              description: 'id of the node',
              jsonSchemaExamples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
            }),
            mode: Schema.Literals(['full-compliance', 'changes-only', 'reports-disabled']),
          }),
        ),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
        jsonSchemaExamples: ['success'],
      }),
    }),
  ),
})

export const getComplianceNodesNodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      nodeId: Schema.String.annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      level: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [4] }),
      precision: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2)))
        .annotate({ jsonSchemaExamples: [0] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getNodeCompliance').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        nodes: Schema.Array(
          Schema.Struct({
            compliance: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Rule compliance level', jsonSchemaExamples: [57.43] }),
            complianceDetails: Schema.Struct({
              error: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1.32] }),
              ),
              noReport: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [36.18] }),
              ),
              successAlreadyOK: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [48.68] }),
              ),
              successNotApplicable: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [5.92] }),
              ),
              successRepaired: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2.63] }),
              ),
              unexpectedMissingComponent: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2.63] }),
              ),
              unexpectedUnknownComponent: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2.63] }),
              ),
            }),
            id: Schema.String.check(Schema.isUUID()).annotate({
              description: 'id of the node',
              jsonSchemaExamples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
            }),
            mode: Schema.Literals(['full-compliance', 'changes-only', 'reports-disabled']),
          }),
        ),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
        jsonSchemaExamples: ['success'],
      }),
    }),
  ),
})

export const getComplianceRulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      level: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [4] }),
      precision: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2)))
        .annotate({ jsonSchemaExamples: [0] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getRulesCompliance').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({
        rules: Schema.Array(
          Schema.Struct({
            compliance: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Rule compliance level', jsonSchemaExamples: [57.43] }),
            complianceDetails: Schema.Struct({
              error: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1.32] }),
              ),
              noReport: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [36.18] }),
              ),
              successAlreadyOK: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [48.68] }),
              ),
              successNotApplicable: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [5.92] }),
              ),
              successRepaired: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2.63] }),
              ),
              unexpectedMissingComponent: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2.63] }),
              ),
              unexpectedUnknownComponent: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2.63] }),
              ),
            }),
            id: Schema.String.check(Schema.isUUID()).annotate({
              description: 'id of the rule',
              jsonSchemaExamples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
            }),
            mode: Schema.Literals(['full-compliance', 'changes-only', 'reports-disabled']),
          }),
        ),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
        jsonSchemaExamples: ['success'],
      }),
    }),
  ),
})

export const getComplianceRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ruleId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      level: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({ jsonSchemaExamples: [4] }),
      precision: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2)))
        .annotate({ jsonSchemaExamples: [0] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getRuleCompliance').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        rules: Schema.Array(
          Schema.Struct({
            compliance: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Rule compliance level', jsonSchemaExamples: [57.43] }),
            complianceDetails: Schema.Struct({
              error: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [1.32] }),
              ),
              noReport: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [36.18] }),
              ),
              successAlreadyOK: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [48.68] }),
              ),
              successNotApplicable: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [5.92] }),
              ),
              successRepaired: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2.63] }),
              ),
              unexpectedMissingComponent: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2.63] }),
              ),
              unexpectedUnknownComponent: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [2.63] }),
              ),
            }),
            id: Schema.String.check(Schema.isUUID()).annotate({
              description: 'id of the rule',
              jsonSchemaExamples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
            }),
            mode: Schema.Literals(['full-compliance', 'changes-only', 'reports-disabled']),
          }),
        ),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
        jsonSchemaExamples: ['success'],
      }),
    }),
  ),
})

export const getCveHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getAllCve').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ CVEs: Schema.Array(CveDetailsSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postCveCheckHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('checkCVE').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ cveChecks: Schema.Array(CveCheckSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getCveCheckConfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getCVECheckConfiguration').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({
        apiKey: Schema.optionalKey(
          Schema.String.annotate({ description: 'Token used by to contact the API to check CVE' }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Url used to check CVE',
            jsonSchemaExamples: ['https://api.rudder.io/cve/v1/'],
          }),
        ),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postCveCheckConfigHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      apiKey: Schema.optionalKey(
        Schema.String.annotate({ description: 'Token used by to contact the API to check CVE' }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Url used to check CVE',
          jsonSchemaExamples: ['https://api.rudder.io/cve/v1/'],
        }),
      ),
    }).annotate({ description: 'CVE check config' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('updateCVECheckConfiguration').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({
        apiKey: Schema.optionalKey(
          Schema.String.annotate({ description: 'Token used by to contact the API to check CVE' }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Url used to check CVE',
            jsonSchemaExamples: ['https://api.rudder.io/cve/v1/'],
          }),
        ),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getCveCheckLastHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getLastCVECheck').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ CVEChecks: Schema.Array(CveCheckSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postCveListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      cveIds: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ description: 'CVE id', jsonSchemaExamples: ['CVE-2019-5953'] }),
        ),
      ),
    }).annotate({ description: 'cveList' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getCVEList').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ CVEs: Schema.Array(CveDetailsSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postCveUpdateIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Url used to update CVE, will default to one set in config',
          jsonSchemaExamples: ['https://nvd.nist.gov/feeds/json/cve/1.1'],
        }),
      ),
      years: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Year of the CVE archive to download',
            jsonSchemaExamples: ['2019'],
          }),
        ),
      ),
    }).annotate({ description: 'CVE update config' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('updateCVE').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        CVEs: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12345] }),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postCveUpdateFsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('readCVEfromFS').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        CVEs: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12345] }),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getDatasourcesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getAllDataSources').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ datasources: Schema.Array(DatasourceSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const putDatasourcesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DatasourceSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('createDataSource').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ datasources: Schema.Array(DatasourceSchema) }).annotate({
        description: 'Information about the data sources',
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postDatasourcesReloadHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('ReloadAllDatasourcesAllNodes').annotate({
        description: 'The id of the action',
      }),
      data: Schema.String.annotate({
        jsonSchemaExamples: [
          'Data for all nodes, for all configured data sources are going to be updated',
        ],
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postDatasourcesReloadDatasourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('ReloadOneDatasourceAllNodes').annotate({
        description: 'The id of the action',
      }),
      data: Schema.String.annotate({
        jsonSchemaExamples: [
          "Data for all nodes, for the 'test-data-source' data source are going to be updated",
        ],
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getDatasourcesDatasourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getDataSource').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ datasources: Schema.Array(DatasourceSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postDatasourcesDatasourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(DatasourceSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('updateDataSource').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ datasources: Schema.Array(DatasourceSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const deleteDatasourcesDatasourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('deleteDataSource').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ datasources: Schema.Array(DatasourceSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getDirectivesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listDirectives').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const putDirectivesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DirectiveNewSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('createDirective').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getDirectivesDirectiveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      directiveId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('directiveDetails').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postDirectivesDirectiveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      directiveId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(DirectiveSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('updateDirective').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const deleteDirectivesDirectiveIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      directiveId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('deleteDirective').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postDirectivesDirectiveIdCheckHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      directiveId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(DirectiveSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('checkDirective').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getGroupsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listGroups').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ groups: Schema.Array(GroupSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const putGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GroupNewSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('createGroup').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ groups: Schema.Array(GroupSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const putGroupsCategoriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GroupCategorySchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('CreateGroupCategory').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({ groupCategories: Schema.Array(GroupCategorySchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getGroupsCategoriesGroupCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupCategoryId: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Group category id',
        jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('GetGroupCategoryDetails').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({ groupCategories: Schema.Array(GroupCategorySchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postGroupsCategoriesGroupCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupCategoryId: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Group category id',
        jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GroupCategoryUpdateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('UpdateGroupCategory').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({ groupCategories: Schema.Array(GroupCategorySchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const deleteGroupsCategoriesGroupCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupCategoryId: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Group category id',
        jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('DeleteGroupCategory').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({ groupCategories: Schema.Array(GroupCategorySchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getGroupsTreeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('GetGroupTree').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        groupCategories: Schema.Struct({}).annotate({
          description: 'Group tree',
          jsonSchemaExamples: [null],
        }),
      }).annotate({
        jsonSchemaExamples: [
          {
            categories: [
              {
                categories: [],
                description: 'That category holds all the system and special target',
                groups: [
                  {
                    description: 'All nodes known by Rudder directly connected to the root server',
                    displayName: 'All nodes managed by root policy server',
                    dynamic: true,
                    enabled: true,
                    id: 'hasPolicyServer-root',
                    nodeIds: [
                      'dd404bda-2785-4959-abaa-8f37a0bbd85e',
                      'f6223b0e-e2aa-4d1f-b6d1-74de8ea8e513',
                      'root',
                    ],
                    query: {
                      composition: 'And',
                      select: 'nodeAndPolicyServer',
                      where: [
                        {
                          attribute: 'policyServerId',
                          comparator: 'eq',
                          objectType: 'node',
                          value: 'root',
                        },
                      ],
                    },
                  },
                ],
                id: 'SystemGroups',
                name: 'System groups',
                parent: 'GroupRoot',
              },
              {
                categories: [],
                description: '',
                groups: [
                  {
                    description: '',
                    displayName: 'Linux nodes',
                    dynamic: false,
                    enabled: true,
                    id: '79d83ff9-24d8-4be6-b1f7-cbb1c173f7a5',
                    nodeIds: [],
                    query: {
                      composition: 'And',
                      select: 'node',
                      where: [
                        { attribute: 'OS', comparator: 'eq', objectType: 'node', value: 'Linux' },
                      ],
                    },
                  },
                ],
                id: '38dd2107-a73b-45fb-916d-e110312abb87',
                name: 'production groups',
                parent: 'GroupRoot',
              },
            ],
            description:
              'This is the root category for the groups (both dynamic and static) and group categories',
            groups: [
              {
                description: '',
                displayName: 'Test Clients',
                dynamic: true,
                enabled: true,
                id: 'af208515-c2f2-4577-bbf4-9fffebbe6629',
                nodeIds: [],
                query: {
                  composition: 'Or',
                  select: 'node',
                  where: [
                    {
                      attribute: 'nodeHostname',
                      comparator: 'regex',
                      objectType: 'node',
                      value: 'servername.*company.net',
                    },
                    {
                      attribute: 'nodeHostname',
                      comparator: 'regex',
                      objectType: 'node',
                      value: 'lt serverbla.*company.net',
                    },
                  ],
                },
              },
              {
                description: '',
                displayName: 'Test Clients',
                dynamic: true,
                enabled: true,
                id: 'd7634b2d-7189-422b-9971-24c29b75da46',
                nodeIds: [],
                query: {
                  composition: 'Or',
                  select: 'node',
                  where: [
                    {
                      attribute: 'nodeHostname',
                      comparator: 'regex',
                      objectType: 'node',
                      value: 'servername.*company.net',
                    },
                    {
                      attribute: 'nodeHostname',
                      comparator: 'regex',
                      objectType: 'node',
                      value: 'lt serverbla.*company.net',
                    },
                  ],
                },
              },
            ],
            id: 'GroupRoot',
            name: 'Root of the group and group categories',
            parent: 'GroupRoot',
          },
        ],
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('groupDetails').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ groups: Schema.Array(GroupSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GroupUpdateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('updateGroup').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ groups: Schema.Array(GroupSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const deleteGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('deleteGroup').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ groups: Schema.Array(GroupSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postGroupsGroupIdReloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('reloadGroup').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ groups: Schema.Array(GroupSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('apiGeneralInformations').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({
        availableVersions: Schema.Array(ApiVersionsSchema),
        documentation: Schema.String.annotate({ description: 'Link to Rudder API description' }),
        endpoints: Schema.Array(ApiEndpointsSchema),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getInfoDetailsEndpointNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointName: Schema.String.annotate({ jsonSchemaExamples: ['listAcceptedNodes'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('apiInformations').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        documentation: Schema.String.annotate({ description: 'Link to Rudder API description' }),
        endpointName: Schema.String.annotate({
          description: 'The endpoint name as key and the endpoint description as value',
        }),
        endpoints: Schema.Array(
          Schema.Struct({
            httpVerb: Schema.optionalKey(Schema.Unknown),
            version: Schema.optionalKey(ApiVersionSchema),
          }).annotate({
            description: 'Supported path and version for that endpoint',
            jsonSchemaExamples: [
              '{\n  "listAcceptedNodes": "List all accepted nodes with configurable details level",\n  "GET": "[8,9,10,11,12,13] /nodes"\n}',
            ],
          }),
        ),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getInfoSectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sectionId: Schema.String.annotate({ jsonSchemaExamples: ['nodes'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('apiSubInformations').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({
        availableVersions: Schema.Array(ApiVersionsSchema),
        documentation: Schema.String.annotate({ description: 'Link to Rudder API description' }),
        endpoints: Schema.Array(ApiEndpointsSchema),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getInventoriesInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('queueInformation').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        queueMaxSize: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [50] }),
        queueSaturated: Schema.Boolean.annotate({
          description: 'Is the inventory queue full',
          jsonSchemaExamples: [false],
        }),
      }).annotate({ description: 'Information about the service' }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postInventoriesUploadHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            'The inventory file. The original file name is used to check extension, that should be .xml[.gz] or .ocs[.gz]',
        }),
      ),
      signature: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            'The signature file. The original file name is used to check extension, that should be ${originalInventoryFileName}.sign[.gz]',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('uploadInventory').annotate({ description: 'The id of the action' }),
      data: Schema.String.annotate({
        jsonSchemaExamples: [
          "Inventory 'file.xml' for Node 'c1bab9fc-bcf6-4d59-a397-84c8e2fc06c0' added to processing queue.",
        ],
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postInventoriesWatcherRestartHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('fileWatcherRestart').annotate({
        description: 'The id of the action',
      }),
      data: Schema.String.annotate({
        jsonSchemaExamples: ['Incoming inventory watcher restarted'],
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postInventoriesWatcherStartHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('fileWatcherStart').annotate({ description: 'The id of the action' }),
      data: Schema.String.annotate({ jsonSchemaExamples: ['Incoming inventory watcher started'] }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postInventoriesWatcherStopHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('fileWatcherStop').annotate({ description: 'The id of the action' }),
      data: Schema.String.annotate({ jsonSchemaExamples: ['Incoming inventory watcher stopped'] }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getMethodsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listTechniques').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ methods: MethodsSchema }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postMethodsReloadHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listTechniques').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ methods: MethodsSchema }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getNodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('default')),
      ).annotate({ jsonSchemaExamples: ['minimal'] }),
      composition: Schema.Literals(['and', 'or'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('and')))
        .annotate({ jsonSchemaExamples: ['and'] }),
      select: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('node'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listAcceptedNodes').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ nodes: Schema.Array(NodeFullSchema) }).annotate({
        description: 'Information about the nodes',
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const putNodesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NodeAddSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('createNode').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        created: Schema.Array(
          Schema.String.annotate({
            description: 'created nodes ID',
            jsonSchemaExamples: ['378740d3-c4a9-4474-8485-478e7e52db52'],
          }),
        ),
        failed: Schema.Array(Schema.String.annotate({ description: 'failed nodes ID' })),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postNodesApplyPolicyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('applyPolicyAllNodes').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Array(
        Schema.Struct({
          hostname: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Node hostname',
              jsonSchemaExamples: ['node.example.com'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Rudder id of the node',
              jsonSchemaExamples: ['249e14ac-2418-457c-a27d-1650907b13c7'],
            }),
          ),
          result: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Result or policy application trigger',
              jsonSchemaExamples: ['Started'],
            }),
          ),
        }),
      ),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getNodesPendingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('default')),
      ).annotate({ jsonSchemaExamples: ['minimal'] }),
      composition: Schema.Literals(['and', 'or'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('and')))
        .annotate({ jsonSchemaExamples: ['and'] }),
      select: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('node'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listPendingNodes').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ nodes: Schema.Array(NodeFullSchema) }).annotate({
        description: 'Information about the nodes',
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postNodesPendingNodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      nodeId: Schema.String.annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Literals(['accepted', 'refused']).annotate({
          description: 'New status of the pending node',
          jsonSchemaExamples: ['accepted'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('changePendingNodeStatus').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({ nodes: Schema.Array(NodeFullSchema) }).annotate({
        description: 'Information about the node',
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getNodesStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))).annotate({
        jsonSchemaExamples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getNodesStatus').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        nodes: Schema.Array(
          Schema.Struct({
            id: Schema.String.annotate({
              description: 'Unique id of the node',
              jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
            }),
            status: Schema.Literals(['pending', 'accepted', 'deleted', 'unknown']).annotate({
              description: 'Status of the node',
            }),
          }),
        ).annotate({ description: 'List of nodeId and associated status' }),
      }).annotate({ description: 'List of nodeId and associated status' }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getNodesNodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      nodeId: Schema.String.annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('default')),
      ).annotate({ jsonSchemaExamples: ['minimal'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('nodeDetails').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ nodes: Schema.Array(NodeFullSchema) }).annotate({
        description: 'Information about the node',
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postNodesNodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      nodeId: Schema.String.annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(NodeSettingsSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('updateNode').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ nodes: Schema.Array(NodeFullSchema) }).annotate({
        description: 'Information about the node',
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const deleteNodesNodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      nodeId: Schema.String.annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      mode: Schema.Literals(['move', 'erase'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('move')))
        .annotate({ jsonSchemaExamples: ['move'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('deleteNode').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ nodes: Schema.Array(NodeFullSchema) }).annotate({
        description: 'Information about the node',
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postNodesNodeIdApplyPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      nodeId: Schema.String.annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
})

export const postNodesNodeIdFetchDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      nodeId: Schema.String.annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('ReloadAllDatasourcesOneNode').annotate({
        description: 'The id of the action',
      }),
      data: Schema.String.annotate({
        jsonSchemaExamples: [
          "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for all configured data sources, is going to be updated",
        ],
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postNodesNodeIdFetchDataDatasourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      nodeId: Schema.String.annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
      datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('ReloadOneDatasourceOneNode').annotate({
        description: 'The id of the action',
      }),
      data: Schema.String.annotate({
        jsonSchemaExamples: [
          "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for ' test-data-source' data source, is going to be updated",
        ],
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getNodesNodeIdInheritedPropertiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      nodeId: Schema.String.annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('nodeInheritedProperties').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Array(NodeInheritedPropertiesSchema).annotate({
        description: 'Information about the node inherited properties',
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getParametersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listParameters').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ parameters: Schema.Array(ParameterSchema) }).annotate({
        description: 'Parameters',
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const putParametersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ParameterSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('createParameter').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ parameters: Schema.Array(ParameterSchema) }).annotate({
        description: 'Parameters',
      }),
      id: Schema.String.annotate({
        description: 'Id of the parameter',
        jsonSchemaExamples: ['rudder_file_edit_footer'],
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getParametersParameterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      parameterId: Schema.String.annotate({ jsonSchemaExamples: ['rudder_file_edit_header'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('parameterDetails').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ parameters: Schema.Array(ParameterSchema) }).annotate({
        description: 'Parameters',
      }),
      id: Schema.String.annotate({
        description: 'Id of the parameter',
        jsonSchemaExamples: ['rudder_file_edit_footer'],
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postParametersParameterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      parameterId: Schema.String.annotate({ jsonSchemaExamples: ['rudder_file_edit_header'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('updateParameter').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ parameters: Schema.Array(ParameterSchema) }).annotate({
        description: 'Parameters',
      }),
      id: Schema.String.annotate({
        description: 'Id of the parameter',
        jsonSchemaExamples: ['rudder_file_edit_footer'],
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const deleteParametersParameterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      parameterId: Schema.String.annotate({ jsonSchemaExamples: ['rudder_file_edit_header'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('deleteParameter').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ parameters: Schema.Array(ParameterSchema) }).annotate({
        description: 'Parameters',
      }),
      id: Schema.String.annotate({
        description: 'Id of the parameter',
        jsonSchemaExamples: ['rudder_file_edit_footer'],
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getRulesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listRules').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ rules: Schema.Array(RuleSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const putRulesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RuleNewSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('createRule').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ rules: Schema.Array(RuleSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const putRulesCategoriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RuleCategorySchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('CreateRuleCategory').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({ ruleCategories: Schema.Array(RuleCategorySchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getRulesCategoriesRuleCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ruleCategoryId: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Rule category id',
        jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('GetRuleCategoryDetails').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({ rulesCategories: Schema.Array(RuleCategorySchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postRulesCategoriesRuleCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ruleCategoryId: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Rule category id',
        jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(RuleCategoryUpdateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('UpdateRuleCategory').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({ ruleCategories: Schema.Array(RuleCategorySchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const deleteRulesCategoriesRuleCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ruleCategoryId: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Rule category id',
        jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('DeleteRuleCategory').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({ groupCategories: Schema.Array(RuleCategorySchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getRulesTreeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('GetRuleTree').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        ruleCategories: Schema.Struct({}).annotate({
          description: 'Rule tree',
          jsonSchemaExamples: [null],
        }),
      }).annotate({
        jsonSchemaExamples: [
          {
            categories: [
              {
                categories: [
                  {
                    categories: [],
                    description: '',
                    id: 'f45ec2fd-69f4-4669-9c22-1af3abe2a107',
                    name: 'Specific dev category',
                    parent: '4306143d-eabf-4478-b7b1-1616f4aa02b5',
                    rules: [
                      {
                        directives: [],
                        displayName: 'my specific Rule',
                        enabled: true,
                        id: 'b7fda4e7-3616-4e99-89b0-8ffadaf6b0f0',
                        longDescription: '',
                        shortDescription: '',
                        system: false,
                        targets: [],
                      },
                    ],
                  },
                ],
                description: '',
                id: '4306143d-eabf-4478-b7b1-1616f4aa02b5',
                name: 'Dev category',
                parent: 'rootRuleCategory',
                rules: [
                  {
                    directives: [],
                    displayName: 'dev Rule',
                    enabled: true,
                    id: 'f2aa50a9-961c-4cce-a266-380cffcdce32',
                    longDescription: '',
                    shortDescription: '',
                    system: false,
                    targets: [],
                  },
                ],
              },
            ],
            description: 'This is the main category of Rules',
            id: 'rootRuleCategory',
            name: 'Rules',
            parent: 'rootRuleCategory',
            rules: [
              {
                directives: [],
                displayName: 'Global security policy',
                enabled: true,
                id: '43cde273-5bb0-466f-8850-7d3fdde03253',
                longDescription: '',
                shortDescription: '',
                system: false,
                targets: [],
              },
              {
                directives: ['bff45fe2-8233-4d28-96aa-78b0390b548b'],
                displayName: 'Global configuration for all nodes',
                enabled: false,
                id: '32377fd7-02fd-43d0-aab7-28460a91347b',
                longDescription:
                  'This Rule was created automatically when Rudder was installed. It can be used to target Directives to all nodes (including the Rudder root server itself), or deleted if you would rather create your own set of Rules (it will never be created again).',
                shortDescription: '',
                system: false,
                targets: [
                  {
                    exclude: { or: [] },
                    include: {
                      or: [
                        'special:all',
                        'special:all_exceptPolicyServers',
                        'special:all_policyServers',
                      ],
                    },
                  },
                ],
              },
            ],
          },
        ],
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ruleId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('ruleDetails').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ rules: Schema.Array(RuleSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ruleId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(RuleWithCategorySchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('updateRule').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ rules: Schema.Array(RuleWithCategorySchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const deleteRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ruleId: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('deleteRule').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ rules: Schema.Array(RuleSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postScaleoutrelayDemoteNodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      nodeId: Schema.String.annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('demoteToNode').annotate({ description: 'The id of the action' }),
      data: Schema.String.annotate({
        description: 'Success or error message',
        jsonSchemaExamples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'],
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postScaleoutrelayPromoteNodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      nodeId: Schema.String.annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('promoteToRelay').annotate({ description: 'The id of the action' }),
      data: Schema.String.annotate({
        description: 'Success or error message',
        jsonSchemaExamples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'],
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getSecretIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getAllSecrets').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        secrets: Schema.Array(
          Schema.Struct({
            description: Schema.String.annotate({
              description: 'The description of the secret to identify it more easily',
              jsonSchemaExamples: ['Password of my super secret user account'],
            }),
            name: Schema.String.annotate({
              description: 'The name of the secret used as a reference on the value',
              jsonSchemaExamples: ['secret-password'],
            }),
          }),
        ).annotate({ description: 'List of API version and status' }),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const putSecretIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SecretsSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('addSecret').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        secrets: Schema.Array(
          Schema.Struct({
            description: Schema.String.annotate({
              description: 'The description of the secret to identify it more easily',
              jsonSchemaExamples: ['Password of my super secret user account'],
            }),
            name: Schema.String.annotate({
              description: 'The name of the secret used as a reference on the value',
              jsonSchemaExamples: ['secret-password'],
            }),
          }),
        ).annotate({ description: 'List of API version and status' }),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postSecretIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SecretsSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('updateSecret').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        secrets: Schema.Array(
          Schema.Struct({
            description: Schema.String.annotate({
              description: 'The description of the secret to identify it more easily',
              jsonSchemaExamples: ['Password of my super secret user account'],
            }),
            name: Schema.String.annotate({
              description: 'The name of the secret used as a reference on the value',
              jsonSchemaExamples: ['secret-password'],
            }),
          }),
        ).annotate({ description: 'List of API version and status' }),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getSecretNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getSecret').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        secrets: Schema.Array(
          Schema.Struct({
            description: Schema.String.annotate({
              description: 'The description of the secret to identify it more easily',
              jsonSchemaExamples: ['Password of my super secret user account'],
            }),
            name: Schema.String.annotate({
              description: 'The name of the secret used as a reference on the value',
              jsonSchemaExamples: ['secret-password'],
            }),
          }),
        ).annotate({ description: 'List of API version and status' }),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const deleteSecretNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('deleteSecret').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        secrets: Schema.Array(
          Schema.Struct({
            description: Schema.String.annotate({
              description: 'The description of the secret to identify it more easily',
              jsonSchemaExamples: ['Password of my super secret user account'],
            }),
            name: Schema.String.annotate({
              description: 'The name of the secret used as a reference on the value',
              jsonSchemaExamples: ['secret-password'],
            }),
          }),
        ).annotate({ description: 'List of API version and status' }),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getSettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getAllSettings').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        settings: Schema.Struct({
          allowed_networks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                allowed_networks: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({
                      description:
                        'Allowed network (`0.0.0.0/0` for no restriction `a.b.c.d/32` for one IP)',
                      jsonSchemaExamples: ['192.168.40.0/24'],
                    }),
                  ).annotate({ description: 'List of allowed networks' }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Rudder id of the policy server',
                    jsonSchemaExamples: ['root'],
                  }),
                ),
              }),
            ).annotate({
              description: 'List of allowed networks for each policy server (root and relays)',
            }),
          ),
          change_message_prompt: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Explanation to display',
              jsonSchemaExamples: ['Please provide a reason for this change'],
            }),
          ),
          display_recent_changes_graphs: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Display changes graphs',
              jsonSchemaExamples: [true],
            }),
          ),
          enable_change_message: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable change audit logs',
              jsonSchemaExamples: [true],
            }),
          ),
          enable_change_request: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable Change Requests',
              jsonSchemaExamples: [false],
            }),
          ),
          enable_javascript_directives: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Enable script evaluation in Directives',
              jsonSchemaExamples: ['enabled'],
            }),
          ),
          enable_self_deployment: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Allow self deployment',
              jsonSchemaExamples: [true],
            }),
          ),
          enable_self_validation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Allow self validation',
              jsonSchemaExamples: [true],
            }),
          ),
          first_run_hour: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'First agent run time - hour',
              jsonSchemaExamples: [0],
            }),
          ),
          first_run_minute: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'First agent run time - minute',
              jsonSchemaExamples: [0],
            }),
          ),
          global_policy_mode: Schema.optionalKey(
            Schema.Literals(['enforce', 'audit']).annotate({
              description: 'Define the default setting for global policy mode',
              jsonSchemaExamples: ['enforce'],
            }),
          ),
          global_policy_mode_overridable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Allow overrides on this default setting',
              jsonSchemaExamples: [true],
            }),
          ),
          heartbeat_frequency: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Send heartbeat every heartbeat_frequency runs (only on **changes-only** compliance mode)',
              jsonSchemaExamples: [10],
            }),
          ),
          mandatory_change_message: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Make message mandatory',
              jsonSchemaExamples: [false],
            }),
          ),
          modified_file_ttl: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of days to retain modified files',
              jsonSchemaExamples: [7],
            }),
          ),
          node_accept_duplicated_hostname: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Allow acceptation of a pending node when another one with the same hostname is already accepted',
            jsonSchemaExamples: [false],
          }),
          node_onaccept_default_policyMode: Schema.optionalKey(
            Schema.Literals(['default', 'enforce', 'audit']).annotate({
              description: 'Default policy mode for accepted node',
              jsonSchemaExamples: ['default'],
            }),
          ),
          node_onaccept_default_state: Schema.optionalKey(
            Schema.Literals([
              'enabled',
              'ignored',
              'empty-policies',
              'initializing',
              'preparing-eol',
            ]).annotate({
              description: 'Set default state for node when they are accepted within Rudder',
              jsonSchemaExamples: ['enabled'],
            }),
          ),
          output_file_ttl: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of days to retain agent output files',
              jsonSchemaExamples: [7],
            }),
          ),
          relay_server_synchronization_method: Schema.optionalKey(
            Schema.Literals(['classic', 'rsync', 'disabled']).annotate({
              description:
                'Method used to synchronize data between server and relays, either "classic" (agent protocol, default), "rsync" (use rsync to synchronize, that you\'ll need to be manually set up), or "disabled" (use third party system to transmit data)',
              jsonSchemaExamples: ['classic'],
            }),
          ),
          relay_server_synchronize_policies: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If **rsync** is set as a synchronization method, use rsync to synchronize policies between Rudder server and relays. If false, you'll have to synchronize policies yourself.",
              jsonSchemaExamples: [true],
            }),
          ),
          relay_server_synchronize_shared_files: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If **rsync** is set as a synchronization method, use rsync to synchronize shared files between Rudder server and relays. If false, you'll have to synchronize shared files yourself.",
            }),
          ),
          reporting_mode: Schema.optionalKey(
            Schema.Literals(['full-compliance', 'changes-only', 'reports-disabled']).annotate({
              description: 'Compliance reporting mode',
              jsonSchemaExamples: ['full-compliance'],
            }),
          ),
          require_time_synchronization: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Require time synchronization between nodes and policy server',
              jsonSchemaExamples: [true],
            }),
          ),
          rudder_compute_changes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Compute list of changes (repaired reports) per rule' }),
          rudder_compute_dyngroups_max_parallelism: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ).annotate({
            description:
              'Set the parallelism to compute dynamic group, as a number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
          }),
          rudder_generation_compute_dyngroups: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Recompute all dynamic groups at the start of policy generation',
          }),
          rudder_generation_continue_on_error: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Policy generation continues on error during NodeConfiguration evaluation',
          }),
          rudder_generation_delay: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('0 seconds')),
          ).annotate({
            description:
              'Set a delay before starting policy generation, this will allow you to accumulate changes before they are deployed to Nodes, and can also lessen webapp resources needs. The value is a number followed by the time unit needed (seconds/s, minutes/m, hours/h ...), ie "5m" for 5 minutes',
          }),
          rudder_generation_js_timeout: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'Policy generation JS evaluation of directive parameter timeout in seconds',
            }),
          rudder_generation_max_parallelism: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('x0.5')),
          ).annotate({
            description:
              'Set the policy generation parallelism, either as an number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
          }),
          rudder_generation_policy: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ).annotate({
            description:
              "Should policy generation be triggered automatically after a change (value 'all'), or should we wait until a manual launch (through api or UI, value 'onlyManual') or even no policy generation at all (value \"none\")",
          }),
          rudder_report_protocol_default: Schema.optionalKey(
            Schema.Literals(['HTTPS', 'SYSLOG']).annotate({
              description: 'Default reporting protocol used',
              jsonSchemaExamples: ['HTTPS'],
            }),
          ),
          rudder_save_db_compliance_details: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Store all compliance details in database' }),
          rudder_save_db_compliance_levels: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Store all compliance levels in database' }),
          rudder_verify_certificates: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Enforce certificate validation in all HTTPS calls' }),
          run_frequency: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Agent run schedule - time between agent runs (in minutes)',
              jsonSchemaExamples: [5],
            }),
          ),
          send_metrics: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Send anonymous usage statistics',
              jsonSchemaExamples: ['not defined'],
            }),
          ),
          splay_time: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum delay after scheduled run time (random interval)',
              jsonSchemaExamples: [5],
            }),
          ),
          unexpected_unbound_var_values: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Allows multiple reports for configuration based on a multivalued variable',
          }),
        }),
      }).annotate({ description: 'Information about the setting' }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getSettingsAllowedNetworksNodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      nodeId: Schema.String.annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getAllowedNetworks').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({
        settings: Schema.Struct({
          allowed_networks: Schema.Array(Schema.Unknown).annotate({
            description: 'Array of allowed networks',
            jsonSchemaExamples: [['162.168.1.0/24', '192.168.2.0/24']],
          }),
        }),
      }).annotate({ description: 'Information about the allowed_networks settings' }),
      id: Schema.String.annotate({
        description: 'Target policy server ID',
        jsonSchemaExamples: ['root'],
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postSettingsAllowedNetworksNodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      nodeId: Schema.String.annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'New value of the allowed networks',
          jsonSchemaExamples: ['enforce'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('modifyAllowedNetworks').annotate({
        description: 'The id of the action',
      }),
      data: Schema.StructWithRest(
        Schema.Struct({
          allowed_networks: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'Array of allowed networks',
              jsonSchemaExamples: [['162.168.1.0/24', '192.168.2.0/24']],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(Schema.makeFilter((input) => ['settings'].every((key) => key in input)))
        .annotate({ description: 'Information about the allowed_networks settings' }),
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The id of the modified node' }),
      ),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postSettingsAllowedNetworksNodeIdDiffHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      nodeId: Schema.String.annotate({
        jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowed_networks: Schema.optionalKey(
        Schema.Struct({
          add: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'List of networks to add to existing allowed networks for that server',
              jsonSchemaExamples: [['192.168.2.0/24', '192.168.0.0/16']],
            }),
          ),
          delete: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'List of networks to remove from existing allowed networks for that server',
              jsonSchemaExamples: [['162.168.1.0/24']],
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('modifySetting').annotate({ description: 'The id of the action' }),
      data: Schema.StructWithRest(
        Schema.Struct({
          allowed_networks: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'Array of allowed networks',
              jsonSchemaExamples: [['192.168.2.0/24', '192.168.0.0/16']],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(Schema.makeFilter((input) => ['settings'].every((key) => key in input)))
        .annotate({ description: 'Information about the allowed_networks settings' }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getSettingsSettingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      settingId: Schema.String.annotate({ jsonSchemaExamples: ['global_policy_mode'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getSetting').annotate({ description: 'The id of the action' }),
      data: Schema.StructWithRest(
        Schema.Struct({
          settingId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Id and value of the property',
              jsonSchemaExamples: ['value'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(Schema.makeFilter((input) => ['settings'].every((key) => key in input)))
        .annotate({ description: 'Information about the setting' }),
      id: Schema.String.annotate({
        description: 'Id of the setting',
        jsonSchemaExamples: ['global_policy_mode'],
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postSettingsSettingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      settingId: Schema.String.annotate({ jsonSchemaExamples: ['global_policy_mode'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.optionalKey(
        Schema.String.annotate({
          description: 'New value of the setting',
          jsonSchemaExamples: ['enforce'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('modifySetting').annotate({ description: 'The id of the action' }),
      data: Schema.StructWithRest(
        Schema.Struct({
          settingId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Id and value of the property',
              jsonSchemaExamples: ['value'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(Schema.makeFilter((input) => ['settings'].every((key) => key in input)))
        .annotate({ description: 'Information about the setting' }),
      id: Schema.String.annotate({
        description: 'Id of the setting',
        jsonSchemaExamples: ['global_policy_mode'],
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getStatusHandler = defineHandler({})

export const getSystemArchivesArchiveKindHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      archiveKind: Schema.Literals([
        'full',
        'groups',
        'rules',
        'directives',
        'parameters',
      ]).annotate({ jsonSchemaExamples: ['full'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literals([
        'archiveFull',
        'archiveGroups',
        'archiveRules',
        'archiveDirectives',
        'archiveParameters',
      ]).annotate({ description: 'The kind of the archive', jsonSchemaExamples: ['archiveFull'] }),
      data: Schema.Struct({
        full: Schema.Array(
          Schema.Struct({
            commiter: Schema.String.annotate({ jsonSchemaExamples: ['Rudder system account'] }),
            gitCommit: Schema.String.annotate({
              jsonSchemaExamples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'],
            }),
            id: Schema.String.annotate({ jsonSchemaExamples: ['2019-09-17_16-06-15.255'] }),
          }),
        ),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postSystemArchivesArchiveKindHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      archiveKind: Schema.Literals([
        'full',
        'groups',
        'rules',
        'directives',
        'parameters',
      ]).annotate({ jsonSchemaExamples: ['full'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literals([
        'archiveFull',
        'archiveGroups',
        'archiveRules',
        'archiveDirectives',
        'archiveParameters',
      ]).annotate({ description: 'The kind of the archive', jsonSchemaExamples: ['archiveFull'] }),
      data: Schema.Struct({
        full: Schema.Struct({
          commiter: Schema.String.annotate({ jsonSchemaExamples: ['Rudder system account'] }),
          gitCommit: Schema.String.annotate({
            jsonSchemaExamples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'],
          }),
          id: Schema.String.annotate({ jsonSchemaExamples: ['2019-09-17_16-06-15.255'] }),
        }),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postSystemArchivesArchiveKindRestoreArchiveRestoreKindHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      archiveKind: Schema.Literals([
        'full',
        'groups',
        'rules',
        'directives',
        'parameters',
      ]).annotate({ jsonSchemaExamples: ['full'] }),
      archiveRestoreKind: Schema.Literals(['latestArchive', 'latestCommit', 'archive ID']).annotate(
        {
          description:
            'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
          jsonSchemaExamples: ['latestCommit'],
        },
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literals([
        'restoreFullLatestArchive',
        'restoreGroupLatestArchive',
        'restoreRulesLatestArchive',
        'restoreDirectivesLatestArchive',
        'restoreParametersLatestArchive',
        'restoreFullLatestCommit',
        'restoreGroupLatestCommit',
        'restoreRulesLatestCommit',
        'restoreDirectivesLatestCommit',
        'restoreParametersLatestCommit',
        'archiveFullDateRestore',
        'archiveGroupDateRestore',
        'archiveRulesDateRestore',
        'archiveDirectivesDateRestore',
        'archiveParametersDateRestore',
      ]).annotate({
        description: 'The kind of the archive',
        jsonSchemaExamples: ['archirestoreFullLatestCommitveFull'],
      }),
      data: Schema.Struct({
        directive: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Started'] })),
        full: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Started'] })),
        groups: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Started'] })),
        parameters: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Started'] })),
        rules: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Started'] })),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getSystemArchivesArchiveKindZipCommitIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      archiveKind: Schema.Literals([
        'full',
        'groups',
        'rules',
        'directives',
        'parameters',
      ]).annotate({ jsonSchemaExamples: ['full'] }),
      commitId: Schema.String,
    }),
  ),
})

export const getSystemHealthcheckHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getHealthcheckResult').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Array(CheckSchema),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getSystemInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getSystemInfo').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        rudder: Schema.Struct({
          'build-time': Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2019-03-25T10:11:23Z'] }),
          'full-version': Schema.String.annotate({ jsonSchemaExamples: ['6.0.4'] }),
          'major-version': Schema.String.annotate({ jsonSchemaExamples: ['6.0'] }),
        }),
      }).annotate({ description: 'Information about the service' }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postSystemMaintenancePurgeSoftwareHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('purgeSoftware').annotate({ description: 'The id of the action' }),
      data: Schema.Array(Schema.String.annotate({ description: 'a success message.' })),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postSystemRegeneratePoliciesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('regeneratePolicies').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({ policies: Schema.Literal('Started') }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postSystemReloadHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('reloadAll').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        groups: Schema.Literal('Started'),
        techniques: Schema.Literal('Started'),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postSystemReloadGroupsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('reloadGroups').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ groups: Schema.Literal('Started') }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postSystemReloadTechniquesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('reloadTechniques').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ techniques: Schema.Literal('Started') }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getSystemStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getStatus').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ global: Schema.optionalKey(Schema.Literal('OK')) }).annotate({
        description: 'Status of the service',
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postSystemUpdatePoliciesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('updatePolicies').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ policies: Schema.Literal('Started') }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getTechniquesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listTechniques').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ techniques: TechniquesSchema }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const putTechniquesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TechniquesSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listTechniques').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ techniques: Schema.Struct({ technique: EditorTechniqueSchema }) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getTechniquesCategoriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listTechniques').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ techniqueCategories: CategoriesTreeSchema }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postTechniquesReloadHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listTechniques').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ techniques: TechniquesSchema }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getTechniquesVersionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listTechniques').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ techniques: TechniquesVersionsSchema }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getTechniquesTechniqueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      techniqueId: Schema.String.annotate({
        description: 'Technique ID',
        jsonSchemaExamples: ['userManagement'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listTechniques').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        techniques: Schema.Array(Schema.Struct({ JREditorTechnique: EditorTechniqueSchema })),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getTechniquesTechniqueIdDirectivesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      techniqueId: Schema.String.annotate({
        description: 'Technique ID',
        jsonSchemaExamples: ['userManagement'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listTechniquesDirectives').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getTechniquesTechniqueIdTechniqueVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      techniqueId: Schema.String.annotate({
        description: 'Technique ID',
        jsonSchemaExamples: ['userManagement'],
      }),
      techniqueVersion: Schema.String.annotate({
        description: 'Technique version',
        jsonSchemaExamples: ['6.0'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listTechniques').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        techniques: Schema.Array(Schema.Struct({ JREditorTechnique: EditorTechniqueSchema })),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postTechniquesTechniqueIdTechniqueVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      techniqueId: Schema.String.annotate({
        description: 'Technique ID',
        jsonSchemaExamples: ['userManagement'],
      }),
      techniqueVersion: Schema.String.annotate({
        description: 'Technique version',
        jsonSchemaExamples: ['6.0'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(TechniquesSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listTechniques').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ techniques: Schema.Struct({ technique: EditorTechniqueSchema }) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const deleteTechniquesTechniqueIdTechniqueVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      techniqueId: Schema.String.annotate({
        description: 'Technique ID',
        jsonSchemaExamples: ['userManagement'],
      }),
      techniqueVersion: Schema.String.annotate({
        description: 'Technique version',
        jsonSchemaExamples: ['6.0'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listTechniques').annotate({ description: 'The id of the action' }),
      data: Schema.StructWithRest(
        Schema.Struct({
          techniques: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String.annotate({
                description: 'Deleted technique ID',
                jsonSchemaExamples: ['foo'],
              }),
              version: Schema.String.annotate({
                description: 'Deleted technique version',
                jsonSchemaExamples: [1],
              }),
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(Schema.makeFilter((input) => ['resources'].every((key) => key in input))),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getTechniquesTechniqueIdTechniqueVersionDirectivesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      techniqueId: Schema.String.annotate({
        description: 'Technique ID',
        jsonSchemaExamples: ['userManagement'],
      }),
      techniqueVersion: Schema.String.annotate({
        description: 'Technique version',
        jsonSchemaExamples: ['6.0'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listTechniqueDirectives').annotate({
        description: 'The id of the action',
      }),
      data: Schema.Struct({ directives: Schema.Array(DirectiveSchema) }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getTechniquesTechniqueIdTechniqueVersionResourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      techniqueId: Schema.String.annotate({
        description: 'Technique ID',
        jsonSchemaExamples: ['userManagement'],
      }),
      techniqueVersion: Schema.String.annotate({
        description: 'Technique version',
        jsonSchemaExamples: ['6.0'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listTechniques').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ resources: TechniquesResourcesSchema }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getTechniquesTechniqueIdTechniqueVersionRevisionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      techniqueId: Schema.String.annotate({
        description: 'Technique ID',
        jsonSchemaExamples: ['userManagement'],
      }),
      techniqueVersion: Schema.String.annotate({
        description: 'Technique version',
        jsonSchemaExamples: ['6.0'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listTechniques').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({ techniques: TechniquesRevisionsSchema }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postUsermanagementHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UsersSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('addUser').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        addedUser: Schema.Struct({
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'this password will be hashed for you if the `isPreHashed` is set on false',
              jsonSchemaExamples: ['passwdWillBeStoredHashed'],
            }),
          ),
          role: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['user'] })).annotate({
              description: "defined user's permissions",
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['John Doe'] }),
          ),
        }),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getUsermanagementRolesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getRole').annotate({ description: 'The id of the action' }),
      data: Schema.Array(
        Schema.Struct({
          id: Schema.Literals(['inventory', 'compliance', 'administrator', 'etc']).annotate({
            description: 'Name of the role',
          }),
          rights: Schema.Array(Schema.Literals(['node_read', 'userAccount_all'])).annotate({
            description: "Role's rights",
          }),
        }),
      ),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postUsermanagementUpdateUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['JaneDoe'] }) }),
  ),
  json: Schema.toStandardSchemaV1(UsersSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('updateUser').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        updatedUser: Schema.Struct({
          password: Schema.String.annotate({
            description: 'New password given',
            jsonSchemaExamples: ['Titi'],
          }),
          role: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['user'] })).annotate({
            description: "defined user's permissions",
          }),
          username: Schema.String.annotate({
            description: 'New Username',
            jsonSchemaExamples: ['Titi'],
          }),
        }),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getUsermanagementUsersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('getUserInfo').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        digest: Schema.Literals(['BCRYPT', 'SHA512', 'SHA256', 'SHA1', 'MD5']),
        users: Schema.Array(UsersSchema),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getUsermanagementUsersReloadHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('reloadUserConf').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        reload: Schema.Struct({ status: Schema.String.annotate({ jsonSchemaExamples: ['Done'] }) }),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const deleteUsermanagementUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['JaneDoe'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('deleteUser').annotate({ description: 'The id of the action' }),
      data: Schema.Struct({
        deletedUser: Schema.Struct({
          username: Schema.String.annotate({
            description: 'Username of the deleted user',
            jsonSchemaExamples: ['Toto'],
          }),
        }),
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const getUsersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listUsers').annotate({ description: 'The id of the action' }),
      data: Schema.Array(ValidatedUserSchema),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const postValidatedUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      validatedUsers: Schema.Array(
        Schema.String.annotate({ jsonSchemaExamples: ['John Do'] }),
      ).annotate({ description: 'list of user to put in validated list' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('addUser').annotate({ description: 'The id of the action' }),
      data: ValidatedUserSchema,
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})

export const deleteValidatedUsersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['JaneDoe'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literal('listUsers').annotate({ description: 'The id of the action' }),
      data: Schema.String.annotate({
        description: 'the user removed from validated list',
        jsonSchemaExamples: ['John Do'],
      }),
      result: Schema.Literals(['success', 'error']).annotate({
        description: 'Result of the request',
      }),
    }),
  ),
})
