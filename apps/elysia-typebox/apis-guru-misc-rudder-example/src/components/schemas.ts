import { t } from 'elysia'

export const AgentKeySchema = t.Object(
  {
    status: t.Optional(
      t.UnionEnum(['certified', 'undefined'], {
        description:
          'Certification status of the security token (reset to `undefined` to trust a new certificate). If `certified`, inventory signature check will be enforced',
        default: undefined,
      }),
    ),
    value: t.String({
      example: '-----BEGIN CERTIFICATE-----\nMIIFqDCC[...]3tALNn\n-----END CERTIFICATE-----',
      description:
        'Certificate (or public key for <6.0 agents) used by the agent. Be careful write a "\\n" after header line and before footer line, JSON does not keep formatting in string.',
    }),
  },
  { description: 'Information about agent key or certificate' },
)

export const ApiEndpointsSchema = t.Array(
  t.Object(
    {
      endpointName: t.Optional(
        t.String({ description: 'The endpoint name for key and its description for value' }),
      ),
      httpVerb: t.Optional(t.Unknown()),
    },
    {
      example:
        "{ 'listAcceptedNodes': 'List all accepted nodes with configurable details level', 'GET': '[8,9,10,11,12,13] /nodes' }",
      description:
        'objects with two fields, the first one has the endpoint name as key and its description as value, the second one has HTTP verb to use (GET, POST PUT, DELETE) as key and the supported version an API path for value.',
    },
  ),
)

export const ApiVersionSchema = t.Object({
  all: t.Optional(
    t.Array(
      t.Object({
        status: t.Unknown(),
        version: t.Integer({ maximum: 9007199254740991, example: 12, description: 'API Version' }),
      }),
      { description: 'List of API version and status' },
    ),
  ),
  latest: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 12,
      description: 'Latest API version available',
    }),
  ),
})

export const ApiVersionsSchema = t.Object({
  all: t.Optional(t.Array(ApiVersionSchema, { description: 'List of API version and status' })),
  latest: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 12,
      description: 'Latest API version available',
    }),
  ),
})

export const ColorSchema = t.Object({
  alpha: t.Number({ minimum: 0, maximum: 1, example: 0.5, description: 'percentage of opacity' }),
  blue: t.Number({
    minimum: 0,
    maximum: 1,
    example: 0.235,
    description: 'percentage of blue component',
  }),
  green: t.Number({
    minimum: 0,
    maximum: 1,
    example: 0.01,
    description: 'percentage of green component',
  }),
  red: t.Number({
    minimum: 0,
    maximum: 1,
    example: 0.2,
    description: 'percentage of red component',
  }),
})

export const LogoSchema = t.Object({
  enable: t.Boolean({ description: 'Whether the wide logo is displayed or not' }),
})

export const BrandingConfSchema = t.Object({
  barColor: ColorSchema,
  displayBar: t.Boolean({ description: 'Whether header bar is displayed or not' }),
  displayBarLogin: t.Boolean({
    description: 'Whether header bar is displayed in login page or not',
  }),
  displayLabel: t.Boolean({ description: "Whether header bar's label is displayed or not" }),
  displayMotd: t.Boolean({
    description: 'Whether the message of the day is displayed in login page or not',
  }),
  labelColor: ColorSchema,
  labelText: t.String({ example: 'Production', description: "The header bar's label title" }),
  motd: t.String({
    example: 'Welcome, please sign in:',
    description: 'Message of the day in login page',
  }),
  smallLogo: LogoSchema,
  wideLogo: LogoSchema,
})

export const CategorySchema = t.Recursive((Self) =>
  t.Object({
    id: t.String({ example: 'systemManagement', description: 'Category ID' }),
    name: t.String({ example: 'User Techniques', description: "Category's name" }),
    path: t.String({ example: 'systemSettings/systemManagement', description: "category's path" }),
    subcategories: t.Array(Self, { example: [], description: 'List of sub categories' }),
  }),
)

export const CategoriesTreeSchema = t.Object({
  id: t.String({ example: '/', description: 'Category ID' }),
  name: t.String({ example: '/', description: "Category's name" }),
  path: t.String({ example: '', description: "Category's path" }),
  subcategories: t.Array(CategorySchema, { description: 'List of sub categories' }),
})

export const ChangeRequestSchema = t.Object(
  {
    acceptable: t.Optional(t.Boolean({ example: true })),
    changes: t.Optional(
      t.Object({
        rules: t.Optional(
          t.Array(t.Object({ action: t.Optional(t.String({ example: 'modify Rule' })) })),
        ),
      }),
    ),
    'created by': t.Optional(t.String({ example: 'Matthieu C.' })),
    description: t.Optional(t.String()),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 42 })),
    name: t.Optional(t.String({ example: 'Remove unused security policy' })),
    status: t.Optional(
      t.UnionEnum(['Deployed', 'Pending deployment', 'Cancelled', 'Pending validation', 'Open'], {
        default: undefined,
      }),
    ),
  },
  { description: 'Content of the change request' },
)

export const CheckSchema = t.Object({
  msg: t.String({ example: 'Only 2GB of RAM left', description: 'Message about the check' }),
  name: t.String({ example: 'RAM available', description: 'Name of the check' }),
  status: t.UnionEnum(['Critical', 'Warning', 'Ok'], {
    description: 'The severity status of the check',
    default: undefined,
  }),
})

export const CveCheckSchema = t.Object({
  cveId: t.Optional(t.String({ example: 'CVE-2019-5953', description: 'CVE id' })),
  nodes: t.Optional(
    t.Array(t.String({ description: 'Node id' }), {
      description: 'Id of Nodes affected by this CVE',
    }),
  ),
  packages: t.Optional(
    t.Array(
      t.Object(
        {
          name: t.Optional(
            t.String({ example: 'libssh2-1', description: 'Name of the package affected' }),
          ),
          version: t.Optional(
            t.String({ example: '1.7.0-1', description: 'Version of the package affected' }),
          ),
        },
        { description: 'Packages affected by this CVE' },
      ),
      { description: 'packages affected by this CVE' },
    ),
  ),
})

export const CveDetailsSchema = t.Object({
  cvssv2: t.Optional(
    t.Object(
      {
        baseScore: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'CVSS V2 base score' }),
        ),
        vector: t.Optional(t.String({ description: 'CVSS V2 vector' })),
      },
      { description: 'CVSS V2 of the CVE' },
    ),
  ),
  cvssv3: t.Optional(
    t.Object(
      {
        baseScore: t.Optional(
          t.Number({ format: 'float (0 to 10)', example: 9.8, description: 'CVSS V3 base score' }),
        ),
        baseSeverity: t.Optional(
          t.UnionEnum(['critical', 'high', 'medium', 'low', 'none'], {
            description: 'CVSS V3 Severity',
            default: undefined,
          }),
        ),
        vector: t.Optional(
          t.String({
            example: 'CVSS:3.0/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H',
            description: 'CVSS V3 vector',
          }),
        ),
      },
      { description: 'CVSS V3 of the CVE' },
    ),
  ),
  cweIds: t.Optional(
    t.Array(t.String({ example: 'CWE-119', description: 'id of a CWE' }), {
      description: 'List of CWE (Common Weakness Enumeration) of the CVE',
    }),
  ),
  description: t.Optional(
    t.Date({
      example:
        'Buffer overflow in GNU Wget 1.20.1 and earlier allows remote attackers to cause a denial-of-service (DoS) or may execute an arbitrary code via unspecified vectors.',
      description: 'CVE Description',
    }),
  ),
  id: t.Optional(t.String({ example: 'CVE-2019-5953', description: 'CVE id' })),
  lastModifiedDate: t.Optional(
    t.Date({ example: '2019-07-03 01:15:00+02', description: 'last Date the CVE was modified' }),
  ),
  publishedDate: t.Optional(
    t.Date({ example: '2019-05-17 18:29:00+02', description: 'Date the CVE was published' }),
  ),
})

export const DatasourceSchema = t.Object({
  description: t.Optional(
    t.String({
      example: 'Synchronize example data from the CMDB',
      description: 'Description of the goal of the data source to create.',
    }),
  ),
  enabled: t.Optional(t.Boolean({ example: true, description: 'Enable or disable data source.' })),
  id: t.Optional(
    t.String({
      example: 'test-data-source',
      description: 'Unique identifier of the data source to create.',
    }),
  ),
  name: t.Optional(
    t.String({
      example: 'Test data source',
      description: 'The human readable name of the data source to create.',
    }),
  ),
  runParameters: t.Optional(
    t.Object(
      {
        onGeneration: t.Optional(
          t.Boolean({
            example: true,
            description: 'Trigger a fetch at the beginning of a policy generation',
          }),
        ),
        onNewNode: t.Optional(
          t.Boolean({
            example: true,
            description: 'Trigger a fetch when a new node is accepted, for that node',
          }),
        ),
        schedule: t.Optional(
          t.Object(
            {
              type: t.Optional(
                t.UnionEnum(['scheduled', 'notscheduled'], {
                  example: 'scheduled',
                  description: '`scheduled` enables periodic update, `notscheduled` disables them',
                  default: undefined,
                }),
              ),
            },
            { description: 'Configure if data source should be fetch periodically' },
          ),
        ),
      },
      {
        description:
          'Parameters to configure when the data source is fetched to update node properties.',
      },
    ),
  ),
  type: t.Optional(
    t.Object(
      {
        name: t.Optional(
          t.Literal('HTTP', { example: 'HTTP', description: 'Data source type name' }),
        ),
        parameters: t.Optional(
          t.Object(
            {
              checkSsl: t.Optional(
                t.Boolean({
                  example: true,
                  description:
                    'Check SSL certificate validity for https. Must be set to false for self-signed certificate',
                }),
              ),
              headers: t.Optional(
                t.Array(
                  t.Object({
                    name: t.Optional(
                      t.String({ example: 'X-API-Key', description: 'Name of the header' }),
                    ),
                    value: t.Optional(
                      t.String({ example: '05ce8e3d9df6', description: 'Value of the header' }),
                    ),
                  }),
                  {
                    description:
                      'Represent HTTP headers for the query. Rudder expansion available.',
                  },
                ),
              ),
              path: t.Optional(
                t.String({
                  description:
                    'JSON path (as defined in [the specification](https://github.com/jayway/JsonPath/), without the leading `$.`) to find the interesting sub-json or string/number/boolean value in the answer. Let empty to use the whole answer as value.',
                }),
              ),
              requestMethod: t.Optional(
                t.UnionEnum(['GET', 'POST'], {
                  example: 'GET',
                  description: 'HTTP method to use to contact the URL.',
                  default: undefined,
                }),
              ),
              requestMode: t.Optional(
                t.Object(
                  {
                    name: t.Optional(
                      t.Literal('byNode', {
                        example: 'byNode',
                        description: 'Node by node strategy',
                      }),
                    ),
                  },
                  { description: 'Configure the strategy used to query the HTTP data source.' },
                ),
              ),
              requestTimeout: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 10,
                  description: 'Timeout in seconds for each HTTP request',
                }),
              ),
              url: t.Optional(
                t.String({
                  example: 'http://jsonplaceholder.typicode.com/users/1',
                  description: 'URL to contact. Rudder expansion available.',
                }),
              ),
            },
            {
              description:
                'You can use Rudder variable expansion (`${rudder.node`, `${node.properties...}`)',
            },
          ),
        ),
      },
      { description: 'Define and configure data source type.' },
    ),
  ),
  updateTimeout: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 30,
      description:
        'Duration in seconds before aborting data source update. The main goal is to prevent never ending requests. If a periodicity if configured, you should set that timeout at a lower value.',
    }),
  ),
})

export const DirectiveSchema = t.Object({
  displayName: t.Optional(
    t.String({
      example: '91252ea2-feb2-412d-8599-c6945fee02c4',
      description: 'Human readable name of the directive',
    }),
  ),
  enabled: t.Optional(t.Boolean({ example: true, description: 'Is the directive enabled' })),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '91252ea2-feb2-412d-8599-c6945fee02c4',
      description: 'Directive id',
    }),
  ),
  longDescription: t.Optional(
    t.String({
      example: '# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)',
      description: 'Description of the technique (rendered as markdown)',
    }),
  ),
  parameters: t.Optional(
    t.Object(
      {},
      {
        example: {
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
        description: 'Directive parameters (depends on the source technique)',
      },
    ),
  ),
  policyMode: t.Optional(
    t.UnionEnum(['enforce', 'audit'], {
      example: 'audit',
      description: 'Policy mode of the directive',
      default: undefined,
    }),
  ),
  priority: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 10,
      example: 5,
      description: 'Directive priority. `0` has highest priority.',
    }),
  ),
  shortDescription: t.Optional(
    t.String({
      example: '91252ea2-feb2-412d-8599-c6945fee02c4',
      description: 'One line directive description',
    }),
  ),
  system: t.Optional(
    t.Boolean({ example: false, description: 'If true it is an internal Rudder directive' }),
  ),
  tags: t.Optional(
    t.Array(
      t.Object(
        {
          name: t.Optional(t.String({ example: 'value', description: 'Value of the `name` key' })),
        },
        { example: { customer: 'MyCompany' } },
      ),
    ),
  ),
  techniqueName: t.Optional(t.String({ example: 'userManagement', description: 'Directive id' })),
  techniqueVersion: t.Optional(t.String({ example: '8.0', description: 'Directive id' })),
})

export const DirectiveNewSchema = t.Object({
  displayName: t.Optional(
    t.String({
      example: '91252ea2-feb2-412d-8599-c6945fee02c4',
      description: 'Human readable name of the directive',
    }),
  ),
  enabled: t.Optional(t.Boolean({ example: true, description: 'Is the directive enabled' })),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '91252ea2-feb2-412d-8599-c6945fee02c4',
      description: 'Directive id',
    }),
  ),
  longDescription: t.Optional(
    t.String({
      example: '# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)',
      description: 'Description of the technique (rendered as markdown)',
    }),
  ),
  parameters: t.Optional(
    t.Object(
      {},
      {
        example: {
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
        description: 'Directive parameters (depends on the source technique)',
      },
    ),
  ),
  priority: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 10,
      example: 5,
      description: 'Directive priority. `0` has highest priority.',
    }),
  ),
  shortDescription: t.Optional(
    t.String({
      example: '91252ea2-feb2-412d-8599-c6945fee02c4',
      description: 'One line directive description',
    }),
  ),
  source: t.Optional(
    t.String({
      format: 'uuid',
      example: 'b9f6d98a-28bc-4d80-90f7-d2f14269e215',
      description:
        'The id of the directive the clone will be based onto. If this parameter if provided,  the new directive will be a clone of this source. Other value will override values from the source.',
    }),
  ),
  system: t.Optional(
    t.Boolean({ example: false, description: 'If true it is an internal Rudder directive' }),
  ),
  tags: t.Optional(
    t.Array(
      t.Object(
        {
          name: t.Optional(t.String({ example: 'value', description: 'Value of the `name` key' })),
        },
        { example: { customer: 'MyCompany' } },
      ),
    ),
  ),
  techniqueName: t.Optional(t.String({ example: 'userManagement', description: 'Directive id' })),
  techniqueVersion: t.Optional(t.String({ example: '8.0', description: 'Directive id' })),
})

export const TechniqueMethodCallSchema = t.Object({
  component: t.Optional(
    t.String({
      example: 'Install apache2',
      description:
        'Component is used in reporting to identify this method call. You can see it as a name',
    }),
  ),
  condition: t.Optional(
    t.String({
      example: 'linux.package_present_vim_repaired',
      description: 'Condition to run this method.',
    }),
  ),
  disableReporting: t.Optional(
    t.Boolean({ example: true, description: 'Should the reporting of this method be disabled' }),
  ),
  id: t.Optional(
    t.String({ example: '6a8de98f-7829-4c1b-b4e7-b9387f27f279', description: 'Method call id' }),
  ),
  method: t.Optional(
    t.String({ example: 'package_present', description: 'Id of the method called' }),
  ),
  parameters: t.Optional(
    t.Array(
      t.Object({
        name: t.Optional(t.String({ example: 'package', description: 'Parameter name' })),
        value: t.Optional(t.String({ example: 'apache2', description: 'Parameter value' })),
      }),
      { description: 'Parameters for this method call' },
    ),
  ),
})

export const TechniqueBlockSchema = t.Recursive((Self) =>
  t.Object({
    calls: t.Optional(
      t.Array(t.Union([TechniqueMethodCallSchema, Self]), {
        example: [],
        description: 'Method and blocks contained by this block',
      }),
    ),
    component: t.Optional(
      t.String({
        example: 'Install my app',
        description:
          'Component is used in reporting to identify this method call. You can see it as a name',
      }),
    ),
    condition: t.Optional(
      t.String({
        example: 'linux.package_present_vim_repaired',
        description: 'Condition to run this method.',
      }),
    ),
    id: t.Optional(
      t.String({ example: '6a8de98f-7829-4c1b-b4e7-b9387f27f279', description: 'Method call id' }),
    ),
    reportingLogic: t.Optional(
      t.Object({
        type: t.Optional(t.String({ example: 'worst', description: 'kind of reporting logic' })),
        value: t.Optional(
          t.String({
            example: 'id/name of a component',
            description: 'reporting value used for some reporting logic (ie focus)',
          }),
        ),
      }),
    ),
  }),
)

export const TechniqueParameterSchema = t.Object({
  description: t.Optional(
    t.String({
      example: 'Name of a package to install',
      description: 'description of this parameter',
    }),
  ),
  id: t.Optional(
    t.String({ example: '6a8de98f-7829-4c1b-b4e7-b9387f27f279', description: 'parameter id' }),
  ),
  mayBeEmpty: t.Optional(
    t.Boolean({
      example: true,
      description: 'May the value given when creating a directive be empty',
    }),
  ),
  name: t.Optional(t.String({ example: 'Package to install', description: 'Parameter name' })),
})

export const TechniqueResourceSchema = t.Object({
  name: t.Optional(
    t.String({
      example: 'conf/my/app/new',
      description: 'resource name. this is the relative path to the resource',
    }),
  ),
  state: t.Optional(
    t.String({
      example: 'modified',
      description:
        'State of the resource file. it can be a value between new, modified, deleted, untouched',
    }),
  ),
})

export const EditorTechniqueSchema = t.Object({
  calls: t.Optional(
    t.Array(t.Union([TechniqueMethodCallSchema, TechniqueBlockSchema]), {
      description: 'Method and blocks contained by this technique',
    }),
  ),
  category: t.Optional(
    t.String({ example: 'user_techniques', description: 'category of this technique' }),
  ),
  description: t.Optional(
    t.String({
      example: 'This techniques apply generic security policies',
      description: 'description of this technique',
    }),
  ),
  id: t.Optional(t.String({ example: 'security-policy', description: 'Technique id' })),
  name: t.Optional(t.String({ example: 'Security Policy', description: 'Technique name' })),
  parameters: t.Optional(
    t.Array(TechniqueParameterSchema, { description: 'Parameters for this technique' }),
  ),
  resources: t.Optional(
    t.Array(TechniqueResourceSchema, { description: 'Resources for this technique' }),
  ),
  source: t.Optional(
    t.String({ example: 'editor', description: 'Source of the technique, always editor here' }),
  ),
  version: t.Optional(t.String({ example: '1.0', description: 'version of this technique' })),
})

export const GroupSchema = t.Object({
  description: t.Optional(
    t.String({ example: 'Documentation for the group', description: 'Group description' }),
  ),
  displayName: t.Optional(
    t.String({ example: 'Ubuntu 18.04 nodes', description: 'Name of the group' }),
  ),
  dynamic: t.Optional(
    t.Boolean({
      description: 'Should the group be dynamically refreshed (if not, it is a static group)',
      default: true,
    }),
  ),
  enabled: t.Optional(t.Boolean({ description: 'Enable or disable the group', default: true })),
  groupClass: t.Optional(
    t.Array(
      t.String({
        example: 'group_ubuntu',
        description:
          'Conditions defined on nodes in the groups. There is one based on the group id, and one based on the group name.',
      }),
    ),
  ),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '32d013f7-b6d8-46c8-99d3-016307fa66c0',
      description: 'Group id',
      default: '{autogenerated}',
    }),
  ),
  nodeIds: t.Optional(
    t.Array(
      t.String({
        example: '109142a2-40eb-4e6d-84b4-7ebe3670474c',
        description: 'Node in the group',
      }),
      { description: 'List of nodes in the group' },
    ),
  ),
  properties: t.Optional(
    t.Array(
      t.Object({
        name: t.String({ example: 'os', description: 'Property name' }),
        value: t.Unknown(),
      }),
      { description: 'Group properties' },
    ),
  ),
  query: t.Optional(
    t.Object(
      {
        composition: t.Optional(
          t.UnionEnum(['and', 'or'], {
            example: 'and',
            description: 'Boolean operator to use between each  `where` criteria.',
            default: 'and',
          }),
        ),
        select: t.Optional(
          t.String({
            description:
              'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
            default: 'node',
          }),
        ),
        where: t.Optional(
          t.Array(
            t.Object({
              attribute: t.Optional(
                t.String({ example: 'OS', description: 'Attribute to compare' }),
              ),
              comparator: t.Optional(t.String({ example: 'eq', description: 'Comparator to use' })),
              objectType: t.Optional(
                t.String({ example: 'node', description: 'Type of the object' }),
              ),
              value: t.Optional(
                t.String({ example: 'Linux', description: 'Value to compare against' }),
              ),
            }),
            { description: 'List of criteria' },
          ),
        ),
      },
      { description: 'The criteria defining the group' },
    ),
  ),
})

export const GroupCategorySchema = t.Object({
  description: t.Optional(
    t.String({ example: 'Nodes by hardware provider', description: 'Group category description' }),
  ),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '32d013f7-b6d8-46c8-99d3-016307fa66c0',
      description: 'Group category id, only provide it when needed.',
      default: '{autogenerated}',
    }),
  ),
  name: t.String({ example: 'Hardware groups', description: 'Name of the group category' }),
  parent: t.String({
    format: 'uuid',
    example: 'b9f6d98a-28bc-4d80-90f7-d2f14269e215',
    description: 'The parent category of the groups',
  }),
})

export const GroupCategoryUpdateSchema = t.Object({
  description: t.Optional(
    t.String({ example: 'Nodes by hardware provider', description: 'Group category description' }),
  ),
  name: t.String({ example: 'Hardware groups', description: 'Name of the group category' }),
  parent: t.String({
    format: 'uuid',
    example: 'b9f6d98a-28bc-4d80-90f7-d2f14269e215',
    description: 'The parent category of the groups',
  }),
})

export const GroupNewSchema = t.Object({
  category: t.String({
    format: 'uuid',
    example: 'e17ecf6a-a9f2-44de-a97c-116d24d30ff4',
    description: "Id of the new group's category",
  }),
  description: t.Optional(
    t.String({ example: 'Documentation for the group', description: 'Group description' }),
  ),
  displayName: t.String({ example: 'Ubuntu 18.04 nodes', description: 'Name of the group' }),
  dynamic: t.Optional(
    t.Boolean({
      description: 'Should the group be dynamically refreshed (if not, it is a static group)',
      default: true,
    }),
  ),
  enabled: t.Optional(t.Boolean({ description: 'Enable or disable the group', default: true })),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '32d013f7-b6d8-46c8-99d3-016307fa66c0',
      description: 'Group id, only provide it when needed.',
      default: '{autogenerated}',
    }),
  ),
  properties: t.Optional(
    t.Array(
      t.Object({
        name: t.String({ example: 'os', description: 'Property name' }),
        value: t.Unknown(),
      }),
      { description: 'Group properties' },
    ),
  ),
  query: t.Optional(
    t.Object(
      {
        composition: t.Optional(
          t.UnionEnum(['and', 'or'], {
            example: 'and',
            description: 'Boolean operator to use between each  `where` criteria.',
            default: 'and',
          }),
        ),
        select: t.Optional(
          t.String({
            description:
              'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
            default: 'node',
          }),
        ),
        where: t.Optional(
          t.Array(
            t.Object({
              attribute: t.Optional(
                t.String({ example: 'OS', description: 'Attribute to compare' }),
              ),
              comparator: t.Optional(t.String({ example: 'eq', description: 'Comparator to use' })),
              objectType: t.Optional(
                t.String({ example: 'node', description: 'Type of the object' }),
              ),
              value: t.Optional(
                t.String({ example: 'Linux', description: 'Value to compare against' }),
              ),
            }),
            { description: 'List of criteria' },
          ),
        ),
      },
      { description: 'The criteria defining the group. If not provided, the group will be empty.' },
    ),
  ),
  source: t.Optional(
    t.String({
      format: 'uuid',
      example: 'b9f6d98a-28bc-4d80-90f7-d2f14269e215',
      description:
        'The id of the group the clone will be based onto. If this parameter if provided,  the new group will be a clone of this source. Other value will override values from the source.',
    }),
  ),
})

export const GroupUpdateSchema = t.Object({
  category: t.Optional(
    t.String({
      format: 'uuid',
      example: 'e17ecf6a-a9f2-44de-a97c-116d24d30ff4',
      description: "Id of the new group's category",
    }),
  ),
  description: t.Optional(
    t.String({ example: 'Documentation for the group', description: 'Group description' }),
  ),
  displayName: t.Optional(
    t.String({ example: 'Ubuntu 18.04 nodes', description: 'Name of the group' }),
  ),
  dynamic: t.Optional(
    t.Boolean({
      description: 'Should the group be dynamically refreshed (if not, it is a static group)',
      default: true,
    }),
  ),
  enabled: t.Optional(t.Boolean({ description: 'Enable or disable the group', default: true })),
  query: t.Optional(
    t.Object(
      {
        composition: t.Optional(
          t.UnionEnum(['and', 'or'], {
            example: 'and',
            description: 'Boolean operator to use between each  `where` criteria.',
            default: 'and',
          }),
        ),
        select: t.Optional(
          t.String({
            description:
              'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
            default: 'node',
          }),
        ),
        where: t.Optional(
          t.Array(
            t.Object({
              attribute: t.Optional(
                t.String({ example: 'OS', description: 'Attribute to compare' }),
              ),
              comparator: t.Optional(t.String({ example: 'eq', description: 'Comparator to use' })),
              objectType: t.Optional(
                t.String({ example: 'node', description: 'Type of the object' }),
              ),
              value: t.Optional(
                t.String({ example: 'Linux', description: 'Value to compare against' }),
              ),
            }),
            { description: 'List of criteria' },
          ),
        ),
      },
      { description: 'The criteria defining the group. If not provided, the group will be empty.' },
    ),
  ),
})

export const MethodParameterSchema = t.Object({
  constraints: t.Object({
    allow_empty_string: t.Boolean({ example: false, description: 'can this parameter be empty ?' }),
    allow_whitespace_string: t.Boolean({
      example: true,
      description:
        'can this parameter allow trailling/ending spaces, or even a full whitespace string ?',
    }),
    max_length: t.Integer({
      maximum: 9007199254740991,
      example: 250,
      description: 'maximum size of a parameter',
    }),
    min_length: t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description: 'minimal size of a parameter',
    }),
    not_regex: t.String({ example: '^c.*', description: 'a regexp to invalidate this parameter' }),
    regex: t.String({ example: '.*', description: 'a regex to validate this parameter' }),
    select: t.Array(t.String({ example: '!=' }), {
      description: 'List of items authorized for this parameter',
    }),
  }),
  description: t.String({
    example: 'Name of a package to install',
    description: 'description of this parameter',
  }),
  name: t.String({ example: 'package', description: 'Parameter name' }),
  typ: t.String({
    example: 'test',
    description:
      'Type of the parameter, probably just a string for now, but can be a dsc "HereString"',
  }),
})

export const MethodsSchema = t.Object(
  {
    agents: t.Array(t.String({ example: 'dsc', description: 'name of an agent' }), {
      description: 'List of agents compatible with this method',
    }),
    category: t.String({ example: 'user_techniques', description: 'category of this technique' }),
    condition: t.Object(
      {
        parameter: t.Optional(
          t.String({
            example: 'package',
            description: 'id of the parameter used to generate condition',
          }),
        ),
        prefix: t.Optional(
          t.String({
            example: 'package_present',
            description: 'Prefix used to generate condition',
          }),
        ),
      },
      { description: 'condition generated by this method' },
    ),
    deprecated: t.Object(
      {
        info: t.Optional(
          t.String({
            example: 'titi',
            description: 'Information notice about the deprecation, especially how to replace it',
          }),
        ),
        replacedBy: t.Optional(
          t.String({ example: 'tutu', description: 'Id of the method replacing this method' }),
        ),
      },
      { description: 'Is this method deprecated ?' },
    ),
    desc: t.String({
      example: 'Enforce the presence of a package',
      description: 'description of this method',
    }),
    documentation: t.String({ example: 'toto', description: 'full documentation of this method' }),
    id: t.String({ example: 'package_present', description: 'method id' }),
    name: t.String({ example: 'Package present', description: 'method name' }),
    parameters: t.Array(MethodParameterSchema, { description: 'Parameters for this technique' }),
    version: t.String({ example: '1.0', description: 'version of this technique' }),
  },
  { description: 'List of available generic methods' },
)

export const OsSchema = t.Object({
  fullName: t.String({
    example: 'Debian GNU/Linux 9 (stretch)',
    description: 'The long description name of the os',
  }),
  name: t.UnionEnum(
    [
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
    ],
    {
      description: 'For Linux, a distribution, for Windows, the commercial name',
      default: undefined,
    },
  ),
  servicePack: t.Optional(t.String({ description: 'a service pack informationnal string' })),
  type: t.UnionEnum(['linux', 'windows', 'solaris', 'aix', 'freebsd', 'unknown'], {
    default: undefined,
  }),
  version: t.String({ example: 9.5, description: 'A string representation of the version' }),
})

export const TimezoneSchema = t.Object(
  {
    name: t.String({ example: 'CEST', description: 'The standard name of the timezone' }),
    offset: t.String({
      example: 200,
      description: 'Timezone offset compared to UTC, in +/-HHMM format',
    }),
  },
  { description: 'Timezone information of the node.' },
)

export const NodeAddSchema = t.Array(
  t.Object({
    agentKey: t.Optional(AgentKeySchema),
    hostname: t.String({
      example: 'my.node.hostname.local',
      description: 'The fully qualified name of the node',
    }),
    id: t.String({
      example: '378740d3-c4a9-4474-8485-478e7e52db52',
      description: 'The Rudder node unique identifier in /opt/rudder/etc/uuid.hive',
    }),
    ipAddresses: t.Array(t.String({ example: '192.168.180.90' }), {
      description: 'an array of IPs.',
    }),
    machineType: t.UnionEnum(
      ['vmware', 'physical', 'vm', 'solariszone', 'qemu', 'xen', 'aixlpar', 'hyperv', 'bsdjail'],
      {
        description: 'The kind of machine for the node (use vm for a generic VM)',
        default: undefined,
      },
    ),
    os: OsSchema,
    policyMode: t.Optional(
      t.UnionEnum(['enforce', 'audit'], {
        description:
          'The policy mode for the node. Can only be specified when status=accepted. If not specified, the default (global) mode will be used',
        default: undefined,
      }),
    ),
    policyServerId: t.Optional(
      t.String({
        example: 'root',
        description: 'The policy server ID for that node. By default, "root"',
      }),
    ),
    properties: t.Array(
      t.Object({
        name: t.String({ example: 'datacenter', description: 'Property name' }),
        value: t.Unknown(),
      }),
      { description: 'Node properties (either set by user or filled by third party sources)' },
    ),
    state: t.Optional(
      t.UnionEnum(['enabled', 'ignored', 'empty-policies', 'initializing', 'preparing-eol'], {
        description:
          'Node lifecycle state. Can only be specified when status=accepted. If not specified, enable is used',
        default: undefined,
      }),
    ),
    status: t.UnionEnum(['accepted', 'pending'], {
      description: 'Target status of the node',
      default: undefined,
    }),
    timezone: t.Optional(TimezoneSchema),
  }),
)

export const NodeFullSchema = t.Object({
  accounts: t.Optional(
    t.Array(t.String({ example: 'root', description: 'User present on the system' }), {
      description: 'User accounts declared in the node',
    }),
  ),
  architectureDescription: t.Optional(
    t.String({ example: 'x86_64', description: 'Information about CPU architecture (32/64 bits)' }),
  ),
  bios: t.Optional(
    t.Object(
      {
        description: t.Optional(
          t.String({
            example: 'FIXME',
            description: 'System provided description of the BIOS (long name)',
          }),
        ),
        editor: t.Optional(t.String({ example: 'innotek GmbH', description: 'BIOS editor' })),
        name: t.Optional(t.String({ example: 'VirtualBox', description: 'BIOS name' })),
        quantity: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'Number of BIOS on the machine',
          }),
        ),
        releaseDate: t.Optional(
          t.String({
            example: '2006-12-01 00:00:00+0000',
            description: 'Release date of the BIOS',
          }),
        ),
        version: t.Optional(t.String({ example: '1.2.3', description: 'BIOS version' })),
      },
      { description: 'BIOS information' },
    ),
  ),
  controllers: t.Optional(
    t.Array(
      t.Object({
        description: t.Optional(
          t.String({ description: 'System provided description of the controller' }),
        ),
        manufacturer: t.Optional(t.String({ description: 'Controller manufacturer' })),
        name: t.Optional(t.String({ description: 'Controller name' })),
        quantity: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'Quantity of that controller',
          }),
        ),
        type: t.Optional(t.String({ description: 'Controller type' })),
      }),
      { description: 'Physical controller information' },
    ),
  ),
  description: t.Optional(
    t.String({ example: '', description: 'A human intended description of the node (not used)' }),
  ),
  environmentVariables: t.Optional(
    t.Array(
      t.Object({
        name: t.Optional(t.String({ example: 'LANG', description: 'Environment variable name' })),
        value: t.Optional(
          t.String({ example: 'en_US.UTF-8', description: 'Environment variable value' }),
        ),
      }),
      { description: 'Environment variables defined on the node in the context of the agent' },
    ),
  ),
  fileSystems: t.Optional(
    t.Array(
      t.Object({
        description: t.Optional(t.String({ description: 'Description of the file system' })),
        fileCount: t.Optional(
          t.Integer({ maximum: 9007199254740991, example: 1456, description: 'Number of files' }),
        ),
        freeSpace: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 3487,
            description: 'Free space remaining',
          }),
        ),
        mountPoint: t.Optional(t.String({ example: '/srv', description: 'Mount point' })),
        name: t.Optional(
          t.String({ example: 'ext4', description: 'Type of file system (`ext4`, `swap`, etc.)' }),
        ),
        totalSpace: t.Optional(
          t.Integer({ maximum: 9007199254740991, example: 208869, description: 'Total space' }),
        ),
      }),
      { description: 'File system declared on the node' },
    ),
  ),
  hostname: t.String({
    example: 'node1.example.com',
    description: 'Fully qualified name of the node',
  }),
  id: t.String({
    example: '9a1773c9-0889-40b6-be89-f6504443ac1b',
    description: 'Unique id of the node',
  }),
  ipAddresses: t.Array(t.String({ example: '192.168.23.45', description: 'IP of the node' }), {
    description: 'IP addresses of the node (IPv4 and IPv6)',
  }),
  lastInventoryDate: t.Optional(
    t.Date({
      example: '2020-02-29T10:11:32Z',
      description:
        'Date and time of the latest generated inventory, if one is available (node time). Up to API v11, format was: "YYYY-MM-dd HH:mm"',
    }),
  ),
  lastRunDate: t.Optional(
    t.Date({
      example: '2020-02-29T14:48:28Z',
      description:
        'Date and time of the latest run, if one is available (node time). Up to API v11, format was: "YYYY-MM-dd HH:mm"',
    }),
  ),
  machine: t.Optional(
    t.Object(
      {
        id: t.Optional(t.String({ description: 'Rudder unique identifier for the machine' })),
        manufacturer: t.Optional(
          t.String({
            example: 'innotek GmbH',
            description: 'Information about machine manufacturer',
          }),
        ),
        provider: t.Optional(
          t.String({ example: 'vbox', description: 'In the case of VM, the VM technology' }),
        ),
        serialNumber: t.Optional(
          t.String({
            example: 'ece12459-2b90-49c9-ab1e-72e38f797421',
            description: 'If available, a unique identifier provided by the machine',
          }),
        ),
        type: t.Optional(
          t.UnionEnum(['Physical', 'Virtual'], {
            example: 'Virtual',
            description: 'Type of the machine',
            default: undefined,
          }),
        ),
      },
      { description: 'Information about the underlying machine' },
    ),
  ),
  managementTechnology: t.Array(
    t.Object({
      capabilities: t.Optional(
        t.Array(
          t.String({
            example: 'xml',
            description:
              'Special capacities of the agent, like parsing xml or yaml, support of advanced acl, etc.',
          }),
          { description: 'List of agent capabilities' },
        ),
      ),
      name: t.String({ example: 'Rudder', description: 'Agent name' }),
      nodeKind: t.Optional(
        t.String({
          example: 'node',
          description:
            'kind of node for the management engine, like `root`, `relay`, `node`, `root-component`',
        }),
      ),
      rootComponents: t.Optional(
        t.Array(
          t.String({
            example: 'rudder-db',
            description: 'A role that node fulfills in management technology',
          }),
          { description: 'Roles fulfilled by the agent' },
        ),
      ),
      version: t.Optional(
        t.String({ example: '6.0.3.release-1.EL.7', description: 'Agent version' }),
      ),
    }),
    { description: 'Management agents running on the node' },
  ),
  managementTechnologyDetails: t.Optional(
    t.Object(
      {
        cfengineKeys: t.Optional(
          t.Array(
            t.String({
              example:
                '-----BEGIN CERTIFICATE-----\\nMIIFqDCC[...]3tALNn\\n-----END CERTIFICATE-----',
              description: 'Certificate (or public key for <6.0 agents) used by the agent',
            }),
            { description: 'Certificates used by the agent' },
          ),
        ),
        cfengineUser: t.Optional(
          t.String({ example: 'root', description: 'Local user account used by the agent' }),
        ),
      },
      { description: 'Additional information about management technology' },
    ),
  ),
  memories: t.Optional(
    t.Array(
      t.Object(
        {
          capacity: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 2, description: 'Size of modules' }),
          ),
          caption: t.Optional(
            t.String({ description: 'Manufacturer provided information about the module' }),
          ),
          description: t.Optional(t.String({ description: 'System provided description' })),
          name: t.Optional(t.String({ description: 'Name of the memory slot or memory module' })),
          quantity: t.Optional(
            t.String({ example: 1, description: 'Number of modules in that slot' }),
          ),
          serialNumber: t.Optional(t.String({ description: 'Serial number of the module' })),
          slotNumber: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 3, description: 'Slot number' }),
          ),
          speed: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1066,
              description: 'Memory speed (frequency)',
            }),
          ),
          type: t.Optional(t.String({ description: 'Memory slot type' })),
        },
        { description: 'Memory slots' },
      ),
      { description: 'Memory slots' },
    ),
  ),
  networkInterfaces: t.Optional(
    t.Array(
      t.Object({
        dhcpServer: t.Optional(
          t.String({
            example: '192.168.34.5',
            description: 'DHCP server managing that network interface',
          }),
        ),
        ipAddresses: t.Optional(
          t.Array(t.String({ example: '192.168.76.4', description: 'IP address' }), {
            description: 'IP addresses of the network interface',
          }),
        ),
        macAddress: t.Optional(
          t.String({
            example: '08:00:27:6f:5c:14',
            description: 'MAC address of the network interface',
          }),
        ),
        mask: t.Optional(
          t.Array(t.String({ example: '255.255.255.0', description: 'Network interface mask' })),
        ),
        name: t.Optional(
          t.String({ example: 'eth0', description: 'Interface name (for ex "eth0")' }),
        ),
        speed: t.Optional(
          t.String({ example: '1000', description: 'Information about synchronization speed' }),
        ),
        status: t.Optional(
          t.String({
            example: 'Up',
            description: 'network interface status (enabled or not, up or down)',
          }),
        ),
        type: t.Optional(
          t.String({
            example: 'ethernet',
            description: 'Information about the type of network interface',
          }),
        ),
      }),
      { description: 'Detailed information about registered network interfaces on the node' },
    ),
  ),
  os: t.Optional(
    t.Object(
      {
        fullName: t.String({
          example: 'CentOS Linux release 7.6.1810 (Core)',
          description: 'Full operating system name',
        }),
        kernelVersion: t.String({
          example: '3.10.0-957.1.3.el7.x86_64',
          description: 'Version of the OS kernel',
        }),
        name: t.String({
          example: 'Centos',
          description: 'Operating system name (distribution on Linux, etc.)',
        }),
        servicePack: t.Optional(
          t.String({ example: '3', description: 'If relevant, the service pack of the OS' }),
        ),
        type: t.UnionEnum(['Windows', 'Linux', 'AIX', 'FreeBSD'], {
          example: 'Linux',
          description: 'Family of the OS',
          default: undefined,
        }),
        version: t.String({ example: '7.6.1810', description: 'OS version' }),
      },
      { description: 'Information about the operating system' },
    ),
  ),
  policyMode: t.Optional(
    t.UnionEnum(['enforce', 'audit', 'default'], {
      example: 'audit',
      description: 'Rudder policy mode for the node (`default` follows the global configuration)',
      default: undefined,
    }),
  ),
  policyServerId: t.String({
    example: 'root',
    description: 'Rudder policy server managing the node',
  }),
  ports: t.Optional(
    t.Array(
      t.Object({
        description: t.Optional(
          t.String({ description: 'System provided description of the port' }),
        ),
        name: t.Optional(t.String({ description: 'Port name' })),
        quantity: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'Quantity of similar ports',
          }),
        ),
        type: t.Optional(t.String({ description: 'Port type' })),
      }),
      { description: 'Physical port information objects' },
    ),
  ),
  processes: t.Optional(
    t.Array(
      t.Object(
        {
          cpuUsage: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'CPU used by the process (at inventory time)',
            }),
          ),
          description: t.Optional(
            t.String({ description: 'System provided description about the process' }),
          ),
          memory: t.Optional(
            t.Number({
              format: 'float',
              example: 0.4000000059604645,
              description: 'Memory allocated to the process (at inventory time)',
            }),
          ),
          name: t.Optional(
            t.String({ example: '/usr/sbin/httpd -DFOREGROUND', description: 'Process name' }),
          ),
          pid: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 3576,
              description: 'PID of the process',
            }),
          ),
          started: t.Optional(
            t.Date({
              example: '2020-02-29 00:24',
              description: 'Started date and time of the process',
            }),
          ),
          tty: t.Optional(t.String({ example: '?', description: 'TTY to which the process is' })),
          user: t.Optional(
            t.String({ example: 'apache', description: 'User account who started the process' }),
          ),
          virtualMemory: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 4380,
              description: 'Virtual memory allocated to the process (at inventory time)',
            }),
          ),
        },
        { description: 'Process information' },
      ),
      { description: 'Process running (at inventory time)' },
    ),
  ),
  processors: t.Optional(
    t.Array(
      t.Object({
        arch: t.Optional(t.String({ example: 'i386', description: 'CPU architecture' })),
        core: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'Number of core for that CPU',
          }),
        ),
        cpuid: t.Optional(t.String({ description: 'Identifier of the CPU' })),
        description: t.Optional(
          t.String({ description: 'System provided description of the CPU' }),
        ),
        externalClock: t.Optional(t.String({ description: 'External clock used by the CPU' })),
        familyName: t.Optional(t.String({ description: 'CPU family' })),
        manufacturer: t.Optional(t.String({ example: 'Intel', description: 'CPU manufacturer' })),
        model: t.Optional(
          t.Integer({ maximum: 9007199254740991, example: 158, description: 'CPU model' }),
        ),
        name: t.Optional(
          t.String({
            example: 'Intel(R) Core(TM) i7-7700HQ CPU @ 2.80GHz',
            description: 'CPU name',
          }),
        ),
        quantity: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'Number of CPU with these features',
          }),
        ),
        speed: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 2800,
            description: 'Speed (frequency) of the CPU',
          }),
        ),
        stepping: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 9,
            description: 'Stepping or power management information',
          }),
        ),
        thread: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'Number of thread by core for the CPU',
          }),
        ),
      }),
      { description: 'CPU information' },
    ),
  ),
  properties: t.Array(
    t.Object({
      name: t.String({ example: 'datacenter', description: 'Property name' }),
      value: t.Unknown(),
    }),
    { description: 'Node properties (either set by user or filled by third party sources)' },
  ),
  ram: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Size of RAM in MB' })),
  slots: t.Optional(
    t.Array(
      t.Object({
        description: t.Optional(
          t.String({ description: 'System provided description of the slots' }),
        ),
        name: t.Optional(t.String({ description: 'Slot name or identifier' })),
        quantity: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Quantity of similar slots' }),
        ),
        status: t.Optional(t.String({ description: 'Slot status (used, powered, etc)' })),
      }),
      { description: 'Physical extension slot information' },
    ),
  ),
  software: t.Optional(
    t.Array(
      t.Object({
        description: t.Optional(
          t.String({
            example: 'A library for getting files from web servers',
            description: 'A description of the software',
          }),
        ),
        editor: t.Optional(t.String({ example: 'CentOS', description: 'Editor of the software' })),
        license: t.Optional(
          t.Object(
            {
              description: t.Optional(t.String({ description: 'License description' })),
              expirationDate: t.Optional(t.Date({ description: 'License expiration date' })),
              name: t.Optional(t.String({ description: 'License name' })),
              oem: t.Optional(
                t.String({ description: 'Is this an OEM license (and information)' }),
              ),
              productId: t.Optional(t.String({ description: 'License product identifier' })),
              productKey: t.Optional(t.String({ description: 'License key' })),
            },
            { description: 'Information about the license' },
          ),
        ),
        name: t.Optional(
          t.String({
            example: 'libcurl',
            description: 'Name of the software (as reported by the node)',
          }),
        ),
        releaseDate: t.Optional(t.Date({ description: 'Release date of the software' })),
        version: t.Optional(
          t.String({ example: '7.29.0-54.el7_7.2', description: 'Version of the software' }),
        ),
      }),
      { description: 'Software installed on the node (can have thousands items)' },
    ),
  ),
  softwareUpdate: t.Optional(
    t.Array(
      t.Object({
        arch: t.Optional(t.String({ description: 'CPU architecture of the update' })),
        description: t.Optional(
          t.String({ description: 'details about the content of the update, if available' }),
        ),
        from: t.Optional(t.String({ description: 'tool that discovered that update' })),
        ids: t.Optional(
          t.Array(
            t.String({
              description:
                'Related identifiers, can be CVE number, vendor-specific advisory (RHSA, etc.)',
            }),
          ),
        ),
        kind: t.Optional(
          t.UnionEnum(['none', 'security', 'defect', 'enhancement', 'other'], {
            description: 'if available, kind of patch provided by that update, else none',
            default: undefined,
          }),
        ),
        name: t.Optional(t.String({ description: 'name of software that can be updated' })),
        severity: t.Optional(
          t.UnionEnum(['critical', 'high', 'moderate', 'low', 'other'], {
            description: 'if available, the severity of the update',
            default: undefined,
          }),
        ),
        source: t.Optional(
          t.String({ description: 'information about the source providing that update' }),
        ),
        version: t.Optional(t.String({ description: 'available version for software' })),
      }),
      { description: 'Software that can be updated on that machine' },
    ),
  ),
  sound: t.Optional(
    t.Array(
      t.Object({
        description: t.Optional(
          t.String({ description: 'System provided description of the sound card' }),
        ),
        name: t.Optional(t.String({ description: 'Sound card name' })),
        quantity: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'Quantity of similar sound cards',
          }),
        ),
      }),
      { description: 'Sound card information' },
    ),
  ),
  status: t.UnionEnum(['pending', 'accepted', 'deleted'], {
    example: 'accepted',
    description: 'Status of the node',
    default: undefined,
  }),
  storage: t.Optional(
    t.Array(
      t.Object({
        description: t.Optional(
          t.String({ description: 'System provided information about the storage' }),
        ),
        firmware: t.Optional(
          t.String({ example: '10', description: 'Storage firmware information' }),
        ),
        manufacturer: t.Optional(t.String({ description: 'Storage manufacturer' })),
        model: t.Optional(t.String({ example: 'VBOXHARDDISK', description: 'Storage model' })),
        name: t.Optional(t.String({ example: 'sda', description: 'Storage name' })),
        quantity: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'Quantity of similar storage',
          }),
        ),
        serialNumber: t.Optional(
          t.String({ example: '000a1954', description: 'Storage serial number' }),
        ),
        size: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 85899,
            description: 'Storage size in MB',
          }),
        ),
        type: t.Optional(t.String({ example: 'disk', description: 'Storage type' })),
      }),
      { description: 'Storage (disks) information objects' },
    ),
  ),
  timezone: t.Optional(
    t.Object({
      name: t.String({ example: 'UTC', description: 'Timezone name' }),
      offset: t.Optional(t.String({ example: '+0000', description: 'Timezone offset to UTC' })),
    }),
  ),
  videos: t.Optional(
    t.Array(
      t.Object({
        chipset: t.Optional(t.String({ description: 'information about video card chipset' })),
        description: t.Optional(
          t.String({ description: 'System provided description for that video card' }),
        ),
        memory: t.Optional(t.String({ description: 'Quantity of memory for that video card' })),
        name: t.Optional(t.String({ description: 'Video card name' })),
        quantity: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'Quantity of similar video cards',
          }),
        ),
        resolution: t.Optional(
          t.String({ description: 'Resolution used by that video card at inventory time' }),
        ),
      }),
      { description: 'Video card information' },
    ),
  ),
  virtualMachines: t.Optional(
    t.Array(
      t.Object({
        description: t.Optional(
          t.String({ description: 'System provided description of the hosted virtual machine' }),
        ),
        memory: t.Optional(
          t.String({ description: 'Memory allocated to the hosted virtual machine' }),
        ),
        name: t.Optional(t.String({ description: 'Name of the hosted virtual machine' })),
        owner: t.Optional(t.String({ description: 'Owner of the hosted virtual machine' })),
        status: t.Optional(
          t.String({ description: 'Status (up, starting, etc) of the hosted virtual machine' }),
        ),
        subsystem: t.Optional(
          t.String({ description: 'Technology of the hosted virtual machine' }),
        ),
        type: t.Optional(t.String({ description: 'Type of the hosted virtual machine' })),
        uuid: t.Optional(
          t.String({ description: 'Unique identifier of the hosted virtual machine' }),
        ),
        vcpu: t.Optional(
          t.String({
            description: 'Number of virtual CPU allocated to the hosted virtual machine',
          }),
        ),
      }),
      { description: 'Hosted virtual machine information' },
    ),
  ),
})

export const NodeInheritedPropertiesSchema = t.Object({
  id: t.String({
    example: '9a1773c9-0889-40b6-be89-f6504443ac1b',
    description: 'Unique id of the node',
  }),
  properties: t.Array(
    t.Object({
      hierarchy: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(
              t.String({
                example: '9180b869-08a3-4173-9dd4-ab68f227e76c',
                description: 'in the case of a group, its identifier',
              }),
            ),
            kind: t.UnionEnum(['global', 'group'], {
              example: 'global',
              description: "The kind of object from which the property's value is inherited",
              default: undefined,
            }),
            name: t.Optional(
              t.String({ example: 'all centos7', description: 'in the case of a group, its name' }),
            ),
            value: t.String({
              example: '{"array":[1,2],"object":{"parent":"value"},"string":"parent"}',
              description:
                'a string representation of the value. If it was a json value, it will be escaped.',
            }),
          }),
          {
            description:
              'A description of the inheritance hierarchy for that property, with most direct parent at head and oldest one at tail',
          },
        ),
      ),
      name: t.String({ example: 'datacenter', description: 'Property name' }),
      origval: t.Optional(t.Unknown()),
      provider: t.Optional(
        t.UnionEnum(['inherited', 'overridden', 'plugin name like datasources'], {
          description: 'Property provider (if the property is not a simple node property)',
          default: undefined,
        }),
      ),
      value: t.Unknown(),
    }),
    { description: 'Node properties (either set by user or filled by third party sources)' },
  ),
})

export const NodeSettingsSchema = t.Object({
  agentKey: t.Optional(AgentKeySchema),
  policyMode: t.Optional(
    t.UnionEnum(['audit', 'enforce', 'default'], {
      example: 'audit',
      description:
        'In which mode the node will apply its configuration policy. Use `default` to use the global mode.',
      default: undefined,
    }),
  ),
  properties: t.Optional(
    t.Array(
      t.Object({
        name: t.String({ example: 'datacenter', description: 'Property name' }),
        value: t.Unknown(),
      }),
    ),
  ),
  state: t.Optional(
    t.UnionEnum(['enabled', 'ignored', 'empty-policies', 'initializing', 'preparing-eol'], {
      example: 'enabled',
      description:
        'The node life cycle state. See [dedicated doc](https://docs.rudder.io/reference/current/usage/advanced_node_management.html#node-lifecycle) for more information.',
      default: undefined,
    }),
  ),
})

export const ParameterSchema = t.Object({
  description: t.Optional(
    t.String({
      example: 'Default inform message put in footer of managed files by Rudder',
      description: 'Description of the parameter',
    }),
  ),
  id: t.String({ example: 'rudder_file_edit_footer', description: 'Name of the parameter' }),
  overridable: t.Optional(
    t.Boolean({ example: false, description: 'Is the global parameter overridable by node' }),
  ),
  value: t.Optional(t.Unknown()),
})

export const RuleTargetSchema = t.UnionEnum(
  [
    'special:all',
    'special:all_exceptPolicyServers',
    'special:all_policyServers',
    'policyServer:${policyServerId}',
    'group:${nodeGroupId}',
  ],
  {
    example: 'policyServer:root',
    description: 'Node and special groups targeted by that rule',
    default: undefined,
  },
)

export const RuleTargetsSchema = t.Array(
  t.Object(
    {
      exclude: t.Object(
        { or: t.Optional(t.Array(RuleTargetSchema)) },
        { description: 'list of groups to exclude from rule application' },
      ),
      include: t.Object(
        { or: t.Optional(t.Array(RuleTargetSchema)) },
        { description: 'list of groups to include in rule application' },
      ),
    },
    {
      example: {
        exclude: { or: ['policyServer:root', 'group:cd377524-808b-4b42-8724-6ef308efeac7'] },
        include: { or: ['special:all'] },
      },
    },
  ),
  { description: 'Node and special groups targeted by that rule' },
)

export const RuleSchema = t.Object({
  directives: t.Optional(
    t.Array(t.String({ description: 'Directive id' }), {
      description: 'Directives linked to the rule',
    }),
  ),
  displayName: t.Optional(t.String({ example: 'Security policy', description: 'Rule name' })),
  enabled: t.Optional(t.Boolean({ example: true, description: 'Is the rule enabled' })),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '0c1713ae-cb9d-4f7b-abda-ca38c5d643ea',
      description: 'Rule id',
    }),
  ),
  longDescription: t.Optional(
    t.String({
      example: 'This rules should be applied to all Linux nodes required basic hardening',
      description: 'Rule documentation',
    }),
  ),
  shortDescription: t.Optional(
    t.String({
      example: 'Baseline applying CIS guidelines',
      description: 'One line rule description',
    }),
  ),
  system: t.Optional(
    t.Boolean({ example: false, description: 'If true it is an internal Rudder rule' }),
  ),
  tags: t.Optional(
    t.Array(
      t.Object(
        {
          name: t.Optional(t.String({ example: 'value', description: 'Value of the `name` key' })),
        },
        { example: { customer: 'MyCompany' } },
      ),
    ),
  ),
  targets: t.Optional(RuleTargetsSchema),
})

export const RuleCategorySchema = t.Object({
  description: t.Optional(
    t.String({
      example: 'Baseline applying CIS guidelines',
      description: 'Rules category description',
    }),
  ),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '32d013f7-b6d8-46c8-99d3-016307fa66c0',
      description: 'Rule category id, only provide it when needed.',
      default: '{autogenerated}',
    }),
  ),
  name: t.String({ example: 'Security policies', description: 'Name of the rule category' }),
  parent: t.String({
    format: 'uuid',
    example: 'b9f6d98a-28bc-4d80-90f7-d2f14269e215',
    description: 'The parent category of the rules',
  }),
})

export const RuleCategoryUpdateSchema = t.Object({
  description: t.Optional(
    t.String({
      example: 'Baseline applying CIS guidelines',
      description: 'Rules category description',
    }),
  ),
  name: t.String({ example: 'Security policies', description: 'Name of the rule category' }),
  parent: t.String({
    format: 'uuid',
    example: 'b9f6d98a-28bc-4d80-90f7-d2f14269e215',
    description: 'The parent category of the rules',
  }),
})

export const RuleNewSchema = t.Object({
  category: t.Optional(
    t.String({
      format: 'uuid',
      example: '38e0c6ea-917f-47b8-82e0-e6a1d3dd62ca',
      description:
        'The parent category id. If provided, the new rule will be in this parent category',
    }),
  ),
  directives: t.Optional(
    t.Array(t.String({ description: 'Directive id' }), {
      description: 'Directives linked to the rule',
    }),
  ),
  displayName: t.Optional(t.String({ example: 'Security policy', description: 'Rule name' })),
  enabled: t.Optional(t.Boolean({ example: true, description: 'Is the rule enabled' })),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '0c1713ae-cb9d-4f7b-abda-ca38c5d643ea',
      description: 'Rule id',
    }),
  ),
  longDescription: t.Optional(
    t.String({
      example: 'This rules should be applied to all Linux nodes required basic hardening',
      description: 'Rule documentation',
    }),
  ),
  shortDescription: t.Optional(
    t.String({
      example: 'Baseline applying CIS guidelines',
      description: 'One line rule description',
    }),
  ),
  source: t.Optional(
    t.String({
      format: 'uuid',
      example: 'b9f6d98a-28bc-4d80-90f7-d2f14269e215',
      description:
        'The id of the rule the clone will be based onto. If this parameter if provided, the new rule will be a clone of this source. Other value will override values from the source.',
    }),
  ),
  system: t.Optional(
    t.Boolean({ example: false, description: 'If true it is an internal Rudder rule' }),
  ),
  tags: t.Optional(
    t.Array(
      t.Object(
        {
          name: t.Optional(t.String({ example: 'value', description: 'Value of the `name` key' })),
        },
        { example: { customer: 'MyCompany' } },
      ),
    ),
  ),
  targets: t.Optional(RuleTargetsSchema),
})

export const RuleWithCategorySchema = t.Object({
  category: t.Optional(
    t.String({
      format: 'uuid',
      example: '38e0c6ea-917f-47b8-82e0-e6a1d3dd62ca',
      description: 'The parent category id.',
    }),
  ),
  directives: t.Optional(
    t.Array(t.String({ description: 'Directive id' }), {
      description: 'Directives linked to the rule',
    }),
  ),
  displayName: t.Optional(t.String({ example: 'Security policy', description: 'Rule name' })),
  enabled: t.Optional(t.Boolean({ example: true, description: 'Is the rule enabled' })),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '0c1713ae-cb9d-4f7b-abda-ca38c5d643ea',
      description: 'Rule id',
    }),
  ),
  longDescription: t.Optional(
    t.String({
      example: 'This rules should be applied to all Linux nodes required basic hardening',
      description: 'Rule documentation',
    }),
  ),
  shortDescription: t.Optional(
    t.String({
      example: 'Baseline applying CIS guidelines',
      description: 'One line rule description',
    }),
  ),
  system: t.Optional(
    t.Boolean({ example: false, description: 'If true it is an internal Rudder rule' }),
  ),
  tags: t.Optional(
    t.Array(
      t.Object(
        {
          name: t.Optional(t.String({ example: 'value', description: 'Value of the `name` key' })),
        },
        { example: { customer: 'MyCompany' } },
      ),
    ),
  ),
  targets: t.Optional(RuleTargetsSchema),
})

export const SecretsSchema = t.Object({
  description: t.Optional(
    t.String({
      example: 'Password of my super secret user account',
      description: 'The description of the secret to identify it more easily',
    }),
  ),
  name: t.Optional(
    t.String({
      example: 'secret-password',
      description: 'The name of the secret used as a reference on the value',
    }),
  ),
  value: t.Optional(
    t.String({
      example: 'nj-k;EO32!kFWewn2Nk,u',
      description: 'The value of the secret it will not be exposed in the interface',
    }),
  ),
})

export const TechniquesSchema = t.Array(EditorTechniqueSchema)

export const TechniquesResourcesSchema = t.Array(
  t.Object({
    name: t.Optional(t.String({ example: 'apply-policy.robot', description: "Resource's name" })),
    state: t.Optional(t.String({ example: 'untouched', description: 'State of the resource' })),
  }),
)

export const TechniquesRevisionsSchema = t.Array(
  t.Object({
    author: t.String({ example: 'admin', description: "Commit's author" }),
    date: t.String({ example: '2022-06-14T16:20:40+02:00', description: "Commit's date" }),
    message: t.String({ example: 'Committing technique bar', description: "Commit's message" }),
    revision: t.String({
      example: '6faf7e9c47f2c3a41784598b5acf2883bd4e1e08',
      description: 'Revision ID',
    }),
  }),
)

export const TechniquesVersionsSchema = t.Array(
  t.Object(
    {
      name: t.Optional(t.String({ description: 'Technique name' })),
      versions: t.Optional(
        t.Array(t.String({ description: 'Technique version' }), {
          description: 'Available versions for this technique',
        }),
      ),
    },
    { example: { name: 'userManagement', version: ['1.0', '1.2', '3.0'] } },
  ),
)

export const UsersSchema = t.Object({
  isPreHahed: t.Optional(
    t.Union([t.Literal(false), t.Literal(true)], {
      description:
        'If you want to provide hashed password set this property to `true` otherwise we will hash the plain password and store the hash',
    }),
  ),
  password: t.Optional(
    t.String({
      example: 'passwdWillBeStoredHashed',
      description: 'this password will be hashed for you if the `isPreHashed` is set on false',
    }),
  ),
  role: t.Optional(
    t.Array(t.String({ example: 'user' }), { description: "Defined user's permissions" }),
  ),
  username: t.Optional(t.String({ example: 'John Doe' })),
})

export const ValidatedUserSchema = t.Object(
  {
    isValidated: t.Boolean({
      description: "whether the user's actions generate chanque-request or not",
    }),
    userExists: t.Boolean({ description: 'whether the user exists in file or not' }),
    username: t.String({ example: 'John Do' }),
  },
  { description: 'list of users with their workflow settings' },
)
