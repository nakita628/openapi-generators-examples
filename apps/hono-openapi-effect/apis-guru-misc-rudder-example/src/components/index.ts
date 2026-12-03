import { resolver } from 'hono-openapi'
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
})
  .annotate({ description: 'Information about agent key or certificate' })
  .annotate({ identifier: 'agent-key' })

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
).annotate({ identifier: 'api-endpoints' })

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
}).annotate({ identifier: 'api-version' })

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
}).annotate({ identifier: 'api-versions' })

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
}).annotate({ identifier: 'color' })

export type Color = Schema.Schema.Type<typeof ColorSchema>

export const LogoSchema = Schema.Struct({
  enable: Schema.Boolean.annotate({ description: 'Whether the wide logo is displayed or not' }),
}).annotate({ identifier: 'logo' })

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
}).annotate({ identifier: 'branding-conf' })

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
}).annotate({ identifier: 'category' })

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const CategoriesTreeSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Category ID', jsonSchemaExamples: ['/'] }),
  name: Schema.String.annotate({ description: "Category's name", jsonSchemaExamples: ['/'] }),
  path: Schema.String.annotate({ description: "Category's path", jsonSchemaExamples: [''] }),
  subcategories: Schema.Array(CategorySchema).annotate({ description: 'List of sub categories' }),
}).annotate({ identifier: 'categories-tree' })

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
})
  .annotate({ description: 'Content of the change request' })
  .annotate({ identifier: 'change-request' })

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
}).annotate({ identifier: 'check' })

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
}).annotate({ identifier: 'cveCheck' })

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
}).annotate({ identifier: 'cveDetails' })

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
}).annotate({ identifier: 'datasource' })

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
}).annotate({ identifier: 'directive' })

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
}).annotate({ identifier: 'directive-new' })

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
}).annotate({ identifier: 'techniqueMethodCall' })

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
}).annotate({ identifier: 'techniqueBlock' })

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
}).annotate({ identifier: 'techniqueParameter' })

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
}).annotate({ identifier: 'techniqueResource' })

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
}).annotate({ identifier: 'editorTechnique' })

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
}).annotate({ identifier: 'group' })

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
}).annotate({ identifier: 'group-category' })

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
}).annotate({ identifier: 'group-category-update' })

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
}).annotate({ identifier: 'group-new' })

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
}).annotate({ identifier: 'group-update' })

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
}).annotate({ identifier: 'methodParameter' })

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
})
  .annotate({ description: 'List of available generic methods' })
  .annotate({ identifier: 'methods' })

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
}).annotate({ identifier: 'os' })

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
})
  .annotate({ description: 'Timezone information of the node.' })
  .annotate({ identifier: 'timezone' })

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
).annotate({ identifier: 'node-add' })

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
}).annotate({ identifier: 'node-full' })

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
}).annotate({ identifier: 'node-inherited-properties' })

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
}).annotate({ identifier: 'node-settings' })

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
}).annotate({ identifier: 'parameter' })

export type Parameter = Schema.Schema.Type<typeof ParameterSchema>

export const RuleTargetSchema = Schema.Literals([
  'special:all',
  'special:all_exceptPolicyServers',
  'special:all_policyServers',
  'policyServer:${policyServerId}',
  'group:${nodeGroupId}',
])
  .annotate({
    description: 'Node and special groups targeted by that rule',
    jsonSchemaExamples: ['policyServer:root'],
  })
  .annotate({ identifier: 'rule-target' })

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
)
  .annotate({ description: 'Node and special groups targeted by that rule' })
  .annotate({ identifier: 'rule-targets' })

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
}).annotate({ identifier: 'rule' })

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
}).annotate({ identifier: 'rule-category' })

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
}).annotate({ identifier: 'rule-category-update' })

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
}).annotate({ identifier: 'rule-new' })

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
}).annotate({ identifier: 'rule-with-category' })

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
}).annotate({ identifier: 'secrets' })

export type Secrets = Schema.Schema.Type<typeof SecretsSchema>

export const TechniquesSchema = Schema.Array(EditorTechniqueSchema).annotate({
  identifier: 'techniques',
})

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
).annotate({ identifier: 'techniques-resources' })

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
).annotate({ identifier: 'techniques-revisions' })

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
).annotate({ identifier: 'techniques-versions' })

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
}).annotate({ identifier: 'users' })

export type Users = Schema.Schema.Type<typeof UsersSchema>

export const ValidatedUserSchema = Schema.Struct({
  isValidated: Schema.Boolean.annotate({
    description: "whether the user's actions generate chanque-request or not",
  }),
  userExists: Schema.Boolean.annotate({ description: 'whether the user exists in file or not' }),
  username: Schema.String.annotate({ jsonSchemaExamples: ['John Do'] }),
})
  .annotate({ description: 'list of users with their workflow settings' })
  .annotate({ identifier: 'validated-user' })

export type ValidatedUser = Schema.Schema.Type<typeof ValidatedUserSchema>

export const ArchiveKindParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['full', 'groups', 'rules', 'directives', 'parameters']).annotate({
      jsonSchemaExamples: ['full'],
    }),
  ),
)
export const ChangeRequestIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  ),
)
export const ComplianceLevelParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  ),
)
export const CompliancePercentPrecisionParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  ),
)
export const DatasourceIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] })),
)
export const DirectiveIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
    }),
  ),
)
export const GroupCategoryIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Group category id',
      jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
    }),
  ),
)
export const GroupIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
    }),
  ),
)
export const IncludeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))).annotate({
      jsonSchemaExamples: ['minimal'],
    }),
  ),
)
export const NodeCompositionParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['and', 'or'])
      .pipe(Schema.withDecodingDefaultType(Effect.succeed('and')))
      .annotate({ jsonSchemaExamples: ['and'] }),
  ),
)
export const NodeDeleteModeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['move', 'erase'])
      .pipe(Schema.withDecodingDefaultType(Effect.succeed('move')))
      .annotate({ jsonSchemaExamples: ['move'] }),
  ),
)
export const NodeIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  ),
)
export const NodeIdsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))).annotate({
      jsonSchemaExamples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'],
    }),
  ),
)
export const NodeSelectParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('node'))),
  ),
)
export const ParameterIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['rudder_file_edit_header'] }),
  ),
)
export const RuleCategoryIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Rule category id',
      jsonSchemaExamples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
    }),
  ),
)
export const RuleIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
    }),
  ),
)
export const SecretNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SettingAllowedNetworksParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  ),
)
export const SettingIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['global_policy_mode'] })),
)
export const TechniqueIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ description: 'Technique ID', jsonSchemaExamples: ['userManagement'] }),
  ),
)
export const TechniqueVersionParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ description: 'Technique version', jsonSchemaExamples: ['6.0'] }),
  ),
)
export const UsernameParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['JaneDoe'] })),
)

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
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'Start execution with config [20200218-112602-11ce4f64]\nHostname        M| State         Technique                 Component                 Key                Message 192.168.210.5   E| compliant     Common                    ncf Initialization                           Configuration library initialization was correct 192.168.210.5   E| compliant     Common                    Update                                       Policy and configuration library are already up to date. No action required. [...]\n## Summary ##################################################################### 90 components verified in 15 directives\n  => 62 components in Enforce mode\n      -> 48 compliant\n      -> 13 not-applicable\n      -> 1 error\n  => 28 components in Audit mode\n      -> 15 compliant\n      -> 3 not-applicable\n      -> 10 non-compliant\nExecution time: 8.89s ################################################################################',
            ],
          }),
        ),
      ),
    },
  },
  description: 'Agent output',
}
