import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const AgentKeySchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union([Type.Literal('certified'), Type.Literal('undefined')], {
        description:
          'Certification status of the security token (reset to `undefined` to trust a new certificate). If `certified`, inventory signature check will be enforced',
      }),
    ),
    value: Type.String({
      description:
        'Certificate (or public key for <6.0 agents) used by the agent. Be careful write a "\\n" after header line and before footer line, JSON does not keep formatting in string.',
      examples: ['-----BEGIN CERTIFICATE-----\nMIIFqDCC[...]3tALNn\n-----END CERTIFICATE-----'],
    }),
  },
  { ref: 'agent-key', description: 'Information about agent key or certificate' },
)

export type AgentKey = Static<typeof AgentKeySchema>

export const ApiEndpointsSchema = Type.Array(
  Type.Object(
    {
      endpointName: Type.Optional(
        Type.String({ description: 'The endpoint name for key and its description for value' }),
      ),
      httpVerb: Type.Optional(Type.Any()),
    },
    {
      description:
        'objects with two fields, the first one has the endpoint name as key and its description as value, the second one has HTTP verb to use (GET, POST PUT, DELETE) as key and the supported version an API path for value.',
      examples: [
        "{ 'listAcceptedNodes': 'List all accepted nodes with configurable details level', 'GET': '[8,9,10,11,12,13] /nodes' }",
      ],
    },
  ),
  { ref: 'api-endpoints' },
)

export type ApiEndpoints = Static<typeof ApiEndpointsSchema>

export const ApiVersionSchema = Type.Object(
  {
    all: Type.Optional(
      Type.Array(
        Type.Object({
          status: Type.Any({
            description: 'Status of the API, either maintained or deprecated',
            examples: ['maintained'],
          }),
          version: Type.Integer({ description: 'API Version', examples: [12] }),
        }),
        { description: 'List of API version and status' },
      ),
    ),
    latest: Type.Optional(
      Type.Integer({ description: 'Latest API version available', examples: [12] }),
    ),
  },
  { ref: 'api-version' },
)

export type ApiVersion = Static<typeof ApiVersionSchema>

export const ApiVersionsSchema = Type.Object(
  {
    all: Type.Optional(
      Type.Array(ApiVersionSchema, { description: 'List of API version and status' }),
    ),
    latest: Type.Optional(
      Type.Integer({ description: 'Latest API version available', examples: [12] }),
    ),
  },
  { ref: 'api-versions' },
)

export type ApiVersions = Static<typeof ApiVersionsSchema>

export const ColorSchema = Type.Object(
  {
    alpha: Type.Number({
      minimum: 0,
      maximum: 1,
      description: 'percentage of opacity',
      examples: [0.5],
    }),
    blue: Type.Number({
      minimum: 0,
      maximum: 1,
      description: 'percentage of blue component',
      examples: [0.235],
    }),
    green: Type.Number({
      minimum: 0,
      maximum: 1,
      description: 'percentage of green component',
      examples: [0.01],
    }),
    red: Type.Number({
      minimum: 0,
      maximum: 1,
      description: 'percentage of red component',
      examples: [0.2],
    }),
  },
  { ref: 'color' },
)

export type Color = Static<typeof ColorSchema>

export const LogoSchema = Type.Object(
  { enable: Type.Boolean({ description: 'Whether the wide logo is displayed or not' }) },
  { ref: 'logo' },
)

export type Logo = Static<typeof LogoSchema>

export const BrandingConfSchema = Type.Object(
  {
    barColor: ColorSchema,
    displayBar: Type.Boolean({ description: 'Whether header bar is displayed or not' }),
    displayBarLogin: Type.Boolean({
      description: 'Whether header bar is displayed in login page or not',
    }),
    displayLabel: Type.Boolean({ description: "Whether header bar's label is displayed or not" }),
    displayMotd: Type.Boolean({
      description: 'Whether the message of the day is displayed in login page or not',
    }),
    labelColor: ColorSchema,
    labelText: Type.String({
      description: "The header bar's label title",
      examples: ['Production'],
    }),
    motd: Type.String({
      description: 'Message of the day in login page',
      examples: ['Welcome, please sign in:'],
    }),
    smallLogo: LogoSchema,
    wideLogo: LogoSchema,
  },
  { ref: 'branding-conf' },
)

export type BrandingConf = Static<typeof BrandingConfSchema>

export const CategorySchema = Type.Cyclic(
  {
    CategorySchema: Type.Object({
      id: Type.String({ description: 'Category ID', examples: ['systemManagement'] }),
      name: Type.String({ description: "Category's name", examples: ['User Techniques'] }),
      path: Type.String({
        description: "category's path",
        examples: ['systemSettings/systemManagement'],
      }),
      subcategories: Type.Array(Type.Ref('CategorySchema'), {
        description: 'List of sub categories',
        examples: [[]],
      }),
    }),
  },
  'CategorySchema',
  { ref: 'category' },
)

export type Category = Static<typeof CategorySchema>

export const CategoriesTreeSchema = Type.Object(
  {
    id: Type.String({ description: 'Category ID', examples: ['/'] }),
    name: Type.String({ description: "Category's name", examples: ['/'] }),
    path: Type.String({ description: "Category's path", examples: [''] }),
    subcategories: Type.Array(CategorySchema, { description: 'List of sub categories' }),
  },
  { ref: 'categories-tree' },
)

export type CategoriesTree = Static<typeof CategoriesTreeSchema>

export const ChangeRequestSchema = Type.Object(
  {
    acceptable: Type.Optional(Type.Boolean({ examples: [true] })),
    changes: Type.Optional(
      Type.Object({
        rules: Type.Optional(
          Type.Array(
            Type.Object({ action: Type.Optional(Type.String({ examples: ['modify Rule'] })) }),
          ),
        ),
      }),
    ),
    'created by': Type.Optional(Type.String({ examples: ['Matthieu C.'] })),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer({ examples: [42] })),
    name: Type.Optional(Type.String({ examples: ['Remove unused security policy'] })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('Deployed'),
        Type.Literal('Pending deployment'),
        Type.Literal('Cancelled'),
        Type.Literal('Pending validation'),
        Type.Literal('Open'),
      ]),
    ),
  },
  { ref: 'change-request', description: 'Content of the change request' },
)

export type ChangeRequest = Static<typeof ChangeRequestSchema>

export const CheckSchema = Type.Object(
  {
    msg: Type.String({
      description: 'Message about the check',
      examples: ['Only 2GB of RAM left'],
    }),
    name: Type.String({ description: 'Name of the check', examples: ['RAM available'] }),
    status: Type.Union([Type.Literal('Critical'), Type.Literal('Warning'), Type.Literal('Ok')], {
      description: 'The severity status of the check',
    }),
  },
  { ref: 'check' },
)

export type Check = Static<typeof CheckSchema>

export const CveCheckSchema = Type.Object(
  {
    cveId: Type.Optional(Type.String({ description: 'CVE id', examples: ['CVE-2019-5953'] })),
    nodes: Type.Optional(
      Type.Array(Type.String({ description: 'Node id' }), {
        description: 'Id of Nodes affected by this CVE',
      }),
    ),
    packages: Type.Optional(
      Type.Array(
        Type.Object(
          {
            name: Type.Optional(
              Type.String({ description: 'Name of the package affected', examples: ['libssh2-1'] }),
            ),
            version: Type.Optional(
              Type.String({
                description: 'Version of the package affected',
                examples: ['1.7.0-1'],
              }),
            ),
          },
          { description: 'Packages affected by this CVE' },
        ),
        { description: 'packages affected by this CVE' },
      ),
    ),
  },
  { ref: 'cveCheck' },
)

export type CveCheck = Static<typeof CveCheckSchema>

export const CveDetailsSchema = Type.Object(
  {
    cvssv2: Type.Optional(
      Type.Object(
        {
          baseScore: Type.Optional(Type.Integer({ description: 'CVSS V2 base score' })),
          vector: Type.Optional(Type.String({ description: 'CVSS V2 vector' })),
        },
        { description: 'CVSS V2 of the CVE' },
      ),
    ),
    cvssv3: Type.Optional(
      Type.Object(
        {
          baseScore: Type.Optional(
            Type.Number({ description: 'CVSS V3 base score', examples: [9.8] }),
          ),
          baseSeverity: Type.Optional(
            Type.Union(
              [
                Type.Literal('critical'),
                Type.Literal('high'),
                Type.Literal('medium'),
                Type.Literal('low'),
                Type.Literal('none'),
              ],
              { description: 'CVSS V3 Severity' },
            ),
          ),
          vector: Type.Optional(
            Type.String({
              description: 'CVSS V3 vector',
              examples: ['CVSS:3.0/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H'],
            }),
          ),
        },
        { description: 'CVSS V3 of the CVE' },
      ),
    ),
    cweIds: Type.Optional(
      Type.Array(Type.String({ description: 'id of a CWE', examples: ['CWE-119'] }), {
        description: 'List of CWE (Common Weakness Enumeration) of the CVE',
      }),
    ),
    description: Type.Optional(
      Type.String({
        format: 'date',
        description: 'CVE Description',
        examples: [
          'Buffer overflow in GNU Wget 1.20.1 and earlier allows remote attackers to cause a denial-of-service (DoS) or may execute an arbitrary code via unspecified vectors.',
        ],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'CVE id', examples: ['CVE-2019-5953'] })),
    lastModifiedDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'last Date the CVE was modified',
        examples: ['2019-07-03 01:15:00+02'],
      }),
    ),
    publishedDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Date the CVE was published',
        examples: ['2019-05-17 18:29:00+02'],
      }),
    ),
  },
  { ref: 'cveDetails' },
)

export type CveDetails = Static<typeof CveDetailsSchema>

export const DatasourceSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Description of the goal of the data source to create.',
        examples: ['Synchronize example data from the CMDB'],
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Enable or disable data source.', examples: [true] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier of the data source to create.',
        examples: ['test-data-source'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The human readable name of the data source to create.',
        examples: ['Test data source'],
      }),
    ),
    runParameters: Type.Optional(
      Type.Object(
        {
          onGeneration: Type.Optional(
            Type.Boolean({
              description: 'Trigger a fetch at the beginning of a policy generation',
              examples: [true],
            }),
          ),
          onNewNode: Type.Optional(
            Type.Boolean({
              description: 'Trigger a fetch when a new node is accepted, for that node',
              examples: [true],
            }),
          ),
          schedule: Type.Optional(
            Type.Object(
              {
                type: Type.Optional(
                  Type.Union([Type.Literal('scheduled'), Type.Literal('notscheduled')], {
                    description:
                      '`scheduled` enables periodic update, `notscheduled` disables them',
                    examples: ['scheduled'],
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
    type: Type.Optional(
      Type.Object(
        {
          name: Type.Optional(
            Type.Literal('HTTP', { description: 'Data source type name', examples: ['HTTP'] }),
          ),
          parameters: Type.Optional(
            Type.Object(
              {
                checkSsl: Type.Optional(
                  Type.Boolean({
                    description:
                      'Check SSL certificate validity for https. Must be set to false for self-signed certificate',
                    examples: [true],
                  }),
                ),
                headers: Type.Optional(
                  Type.Array(
                    Type.Object({
                      name: Type.Optional(
                        Type.String({ description: 'Name of the header', examples: ['X-API-Key'] }),
                      ),
                      value: Type.Optional(
                        Type.String({
                          description: 'Value of the header',
                          examples: ['05ce8e3d9df6'],
                        }),
                      ),
                    }),
                    {
                      description:
                        'Represent HTTP headers for the query. Rudder expansion available.',
                    },
                  ),
                ),
                path: Type.Optional(
                  Type.String({
                    description:
                      'JSON path (as defined in [the specification](https://github.com/jayway/JsonPath/), without the leading `$.`) to find the interesting sub-json or string/number/boolean value in the answer. Let empty to use the whole answer as value.',
                  }),
                ),
                requestMethod: Type.Optional(
                  Type.Union([Type.Literal('GET'), Type.Literal('POST')], {
                    description: 'HTTP method to use to contact the URL.',
                    examples: ['GET'],
                  }),
                ),
                requestMode: Type.Optional(
                  Type.Object(
                    {
                      name: Type.Optional(
                        Type.Literal('byNode', {
                          description: 'Node by node strategy',
                          examples: ['byNode'],
                        }),
                      ),
                    },
                    { description: 'Configure the strategy used to query the HTTP data source.' },
                  ),
                ),
                requestTimeout: Type.Optional(
                  Type.Integer({
                    description: 'Timeout in seconds for each HTTP request',
                    examples: [10],
                  }),
                ),
                url: Type.Optional(
                  Type.String({
                    description: 'URL to contact. Rudder expansion available.',
                    examples: ['http://jsonplaceholder.typicode.com/users/1'],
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
    updateTimeout: Type.Optional(
      Type.Integer({
        description:
          'Duration in seconds before aborting data source update. The main goal is to prevent never ending requests. If a periodicity if configured, you should set that timeout at a lower value.',
        examples: [30],
      }),
    ),
  },
  { ref: 'datasource' },
)

export type Datasource = Static<typeof DatasourceSchema>

export const DirectiveSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Human readable name of the directive',
        examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Is the directive enabled', examples: [true] }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Directive id',
        examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
      }),
    ),
    longDescription: Type.Optional(
      Type.String({
        description: 'Description of the technique (rendered as markdown)',
        examples: ['# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)'],
      }),
    ),
    parameters: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Directive parameters (depends on the source technique)',
          examples: [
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
                            {
                              var: { name: 'FILE_AND_FOLDER_MANAGEMENT_PATH', value: '/root/test' },
                            },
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
                              var: {
                                name: 'FILE_AND_FOLDER_MANAGEMENT_POST_HOOK_COMMAND',
                                value: '',
                              },
                            },
                            {
                              var: {
                                name: 'FILE_AND_FOLDER_MANAGEMENT_POST_HOOK_RUN',
                                value: 'false',
                              },
                            },
                          ],
                        },
                      },
                    ],
                    vars: [
                      { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_ACTION', value: 'copy' } },
                      {
                        var: {
                          name: 'FILE_AND_FOLDER_MANAGEMENT_SOURCE',
                          value: '/vagrant/node.sh',
                        },
                      },
                      {
                        var: { name: 'FILE_AND_FOLDER_MANAGEMENT_SYMLINK_ENFORCE', value: 'false' },
                      },
                    ],
                  },
                },
              ],
            },
          ],
        },
      ),
    ),
    policyMode: Type.Optional(
      Type.Union([Type.Literal('enforce'), Type.Literal('audit')], {
        description: 'Policy mode of the directive',
        examples: ['audit'],
      }),
    ),
    priority: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 10,
        description: 'Directive priority. `0` has highest priority.',
        examples: [5],
      }),
    ),
    shortDescription: Type.Optional(
      Type.String({
        description: 'One line directive description',
        examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
      }),
    ),
    system: Type.Optional(
      Type.Boolean({
        description: 'If true it is an internal Rudder directive',
        examples: [false],
      }),
    ),
    tags: Type.Optional(
      Type.Array(
        Type.Object(
          {
            name: Type.Optional(
              Type.String({ description: 'Value of the `name` key', examples: ['value'] }),
            ),
          },
          { examples: [{ customer: 'MyCompany' }] },
        ),
      ),
    ),
    techniqueName: Type.Optional(
      Type.String({ description: 'Directive id', examples: ['userManagement'] }),
    ),
    techniqueVersion: Type.Optional(
      Type.String({ description: 'Directive id', examples: ['8.0'] }),
    ),
  },
  { ref: 'directive' },
)

export type Directive = Static<typeof DirectiveSchema>

export const DirectiveNewSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Human readable name of the directive',
        examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Is the directive enabled', examples: [true] }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Directive id',
        examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
      }),
    ),
    longDescription: Type.Optional(
      Type.String({
        description: 'Description of the technique (rendered as markdown)',
        examples: ['# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)'],
      }),
    ),
    parameters: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Directive parameters (depends on the source technique)',
          examples: [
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
                            {
                              var: { name: 'FILE_AND_FOLDER_MANAGEMENT_PATH', value: '/root/test' },
                            },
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
                              var: {
                                name: 'FILE_AND_FOLDER_MANAGEMENT_POST_HOOK_COMMAND',
                                value: '',
                              },
                            },
                            {
                              var: {
                                name: 'FILE_AND_FOLDER_MANAGEMENT_POST_HOOK_RUN',
                                value: 'false',
                              },
                            },
                          ],
                        },
                      },
                    ],
                    vars: [
                      { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_ACTION', value: 'copy' } },
                      {
                        var: {
                          name: 'FILE_AND_FOLDER_MANAGEMENT_SOURCE',
                          value: '/vagrant/node.sh',
                        },
                      },
                      {
                        var: { name: 'FILE_AND_FOLDER_MANAGEMENT_SYMLINK_ENFORCE', value: 'false' },
                      },
                    ],
                  },
                },
              ],
            },
          ],
        },
      ),
    ),
    priority: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 10,
        description: 'Directive priority. `0` has highest priority.',
        examples: [5],
      }),
    ),
    shortDescription: Type.Optional(
      Type.String({
        description: 'One line directive description',
        examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
      }),
    ),
    source: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The id of the directive the clone will be based onto. If this parameter if provided,  the new directive will be a clone of this source. Other value will override values from the source.',
        examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
      }),
    ),
    system: Type.Optional(
      Type.Boolean({
        description: 'If true it is an internal Rudder directive',
        examples: [false],
      }),
    ),
    tags: Type.Optional(
      Type.Array(
        Type.Object(
          {
            name: Type.Optional(
              Type.String({ description: 'Value of the `name` key', examples: ['value'] }),
            ),
          },
          { examples: [{ customer: 'MyCompany' }] },
        ),
      ),
    ),
    techniqueName: Type.Optional(
      Type.String({ description: 'Directive id', examples: ['userManagement'] }),
    ),
    techniqueVersion: Type.Optional(
      Type.String({ description: 'Directive id', examples: ['8.0'] }),
    ),
  },
  { ref: 'directive-new' },
)

export type DirectiveNew = Static<typeof DirectiveNewSchema>

export const TechniqueMethodCallSchema = Type.Object(
  {
    component: Type.Optional(
      Type.String({
        description:
          'Component is used in reporting to identify this method call. You can see it as a name',
        examples: ['Install apache2'],
      }),
    ),
    condition: Type.Optional(
      Type.String({
        description: 'Condition to run this method.',
        examples: ['linux.package_present_vim_repaired'],
      }),
    ),
    disableReporting: Type.Optional(
      Type.Boolean({
        description: 'Should the reporting of this method be disabled',
        examples: [true],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Method call id',
        examples: ['6a8de98f-7829-4c1b-b4e7-b9387f27f279'],
      }),
    ),
    method: Type.Optional(
      Type.String({ description: 'Id of the method called', examples: ['package_present'] }),
    ),
    parameters: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(
            Type.String({ description: 'Parameter name', examples: ['package'] }),
          ),
          value: Type.Optional(
            Type.String({ description: 'Parameter value', examples: ['apache2'] }),
          ),
        }),
        { description: 'Parameters for this method call' },
      ),
    ),
  },
  { ref: 'techniqueMethodCall' },
)

export type TechniqueMethodCall = Static<typeof TechniqueMethodCallSchema>

export const TechniqueBlockSchema = Type.Cyclic(
  {
    TechniqueBlockSchema: Type.Object({
      calls: Type.Optional(
        Type.Array(Type.Union([TechniqueMethodCallSchema, Type.Ref('TechniqueBlockSchema')]), {
          description: 'Method and blocks contained by this block',
          examples: [[]],
        }),
      ),
      component: Type.Optional(
        Type.String({
          description:
            'Component is used in reporting to identify this method call. You can see it as a name',
          examples: ['Install my app'],
        }),
      ),
      condition: Type.Optional(
        Type.String({
          description: 'Condition to run this method.',
          examples: ['linux.package_present_vim_repaired'],
        }),
      ),
      id: Type.Optional(
        Type.String({
          description: 'Method call id',
          examples: ['6a8de98f-7829-4c1b-b4e7-b9387f27f279'],
        }),
      ),
      reportingLogic: Type.Optional(
        Type.Object({
          type: Type.Optional(
            Type.String({ description: 'kind of reporting logic', examples: ['worst'] }),
          ),
          value: Type.Optional(
            Type.String({
              description: 'reporting value used for some reporting logic (ie focus)',
              examples: ['id/name of a component'],
            }),
          ),
        }),
      ),
    }),
  },
  'TechniqueBlockSchema',
  { ref: 'techniqueBlock' },
)

export type TechniqueBlock = Static<typeof TechniqueBlockSchema>

export const TechniqueParameterSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'description of this parameter',
        examples: ['Name of a package to install'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'parameter id',
        examples: ['6a8de98f-7829-4c1b-b4e7-b9387f27f279'],
      }),
    ),
    mayBeEmpty: Type.Optional(
      Type.Boolean({
        description: 'May the value given when creating a directive be empty',
        examples: [true],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Parameter name', examples: ['Package to install'] }),
    ),
  },
  { ref: 'techniqueParameter' },
)

export type TechniqueParameter = Static<typeof TechniqueParameterSchema>

export const TechniqueResourceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'resource name. this is the relative path to the resource',
        examples: ['conf/my/app/new'],
      }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          'State of the resource file. it can be a value between new, modified, deleted, untouched',
        examples: ['modified'],
      }),
    ),
  },
  { ref: 'techniqueResource' },
)

export type TechniqueResource = Static<typeof TechniqueResourceSchema>

export const EditorTechniqueSchema = Type.Object(
  {
    calls: Type.Optional(
      Type.Array(Type.Union([TechniqueMethodCallSchema, TechniqueBlockSchema]), {
        description: 'Method and blocks contained by this technique',
      }),
    ),
    category: Type.Optional(
      Type.String({ description: 'category of this technique', examples: ['user_techniques'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'description of this technique',
        examples: ['This techniques apply generic security policies'],
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Technique id', examples: ['security-policy'] })),
    name: Type.Optional(
      Type.String({ description: 'Technique name', examples: ['Security Policy'] }),
    ),
    parameters: Type.Optional(
      Type.Array(TechniqueParameterSchema, { description: 'Parameters for this technique' }),
    ),
    resources: Type.Optional(
      Type.Array(TechniqueResourceSchema, { description: 'Resources for this technique' }),
    ),
    source: Type.Optional(
      Type.String({
        description: 'Source of the technique, always editor here',
        examples: ['editor'],
      }),
    ),
    version: Type.Optional(
      Type.String({ description: 'version of this technique', examples: ['1.0'] }),
    ),
  },
  { ref: 'editorTechnique' },
)

export type EditorTechnique = Static<typeof EditorTechniqueSchema>

export const GroupSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Group description', examples: ['Documentation for the group'] }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Name of the group', examples: ['Ubuntu 18.04 nodes'] }),
    ),
    dynamic: Type.Optional(
      Type.Boolean({
        description: 'Should the group be dynamically refreshed (if not, it is a static group)',
        default: true,
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Enable or disable the group', default: true }),
    ),
    groupClass: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'Conditions defined on nodes in the groups. There is one based on the group id, and one based on the group name.',
          examples: ['group_ubuntu'],
        }),
      ),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Group id',
        examples: ['32d013f7-b6d8-46c8-99d3-016307fa66c0'],
        default: '{autogenerated}',
      }),
    ),
    nodeIds: Type.Optional(
      Type.Array(
        Type.String({
          description: 'Node in the group',
          examples: ['109142a2-40eb-4e6d-84b4-7ebe3670474c'],
        }),
        { description: 'List of nodes in the group' },
      ),
    ),
    properties: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.String({ description: 'Property name', examples: ['os'] }),
          value: Type.Any({
            description: 'Property value (can be a string or JSON object)',
            examples: ['debian10'],
          }),
        }),
        { description: 'Group properties' },
      ),
    ),
    query: Type.Optional(
      Type.Object(
        {
          composition: Type.Optional(
            Type.Union([Type.Literal('and'), Type.Literal('or')], {
              description: 'Boolean operator to use between each  `where` criteria.',
              examples: ['and'],
              default: 'and',
            }),
          ),
          select: Type.Optional(
            Type.String({
              description:
                'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
              default: 'node',
            }),
          ),
          where: Type.Optional(
            Type.Array(
              Type.Object({
                attribute: Type.Optional(
                  Type.String({ description: 'Attribute to compare', examples: ['OS'] }),
                ),
                comparator: Type.Optional(
                  Type.String({ description: 'Comparator to use', examples: ['eq'] }),
                ),
                objectType: Type.Optional(
                  Type.String({ description: 'Type of the object', examples: ['node'] }),
                ),
                value: Type.Optional(
                  Type.String({ description: 'Value to compare against', examples: ['Linux'] }),
                ),
              }),
              { description: 'List of criteria' },
            ),
          ),
        },
        { description: 'The criteria defining the group' },
      ),
    ),
  },
  { ref: 'group' },
)

export type Group = Static<typeof GroupSchema>

export const GroupCategorySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Group category description',
        examples: ['Nodes by hardware provider'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Group category id, only provide it when needed.',
        examples: ['32d013f7-b6d8-46c8-99d3-016307fa66c0'],
        default: '{autogenerated}',
      }),
    ),
    name: Type.String({ description: 'Name of the group category', examples: ['Hardware groups'] }),
    parent: Type.String({
      format: 'uuid',
      description: 'The parent category of the groups',
      examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
    }),
  },
  { ref: 'group-category' },
)

export type GroupCategory = Static<typeof GroupCategorySchema>

export const GroupCategoryUpdateSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Group category description',
        examples: ['Nodes by hardware provider'],
      }),
    ),
    name: Type.String({ description: 'Name of the group category', examples: ['Hardware groups'] }),
    parent: Type.String({
      format: 'uuid',
      description: 'The parent category of the groups',
      examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
    }),
  },
  { ref: 'group-category-update' },
)

export type GroupCategoryUpdate = Static<typeof GroupCategoryUpdateSchema>

export const GroupNewSchema = Type.Object(
  {
    category: Type.String({
      format: 'uuid',
      description: "Id of the new group's category",
      examples: ['e17ecf6a-a9f2-44de-a97c-116d24d30ff4'],
    }),
    description: Type.Optional(
      Type.String({ description: 'Group description', examples: ['Documentation for the group'] }),
    ),
    displayName: Type.String({
      description: 'Name of the group',
      examples: ['Ubuntu 18.04 nodes'],
    }),
    dynamic: Type.Optional(
      Type.Boolean({
        description: 'Should the group be dynamically refreshed (if not, it is a static group)',
        default: true,
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Enable or disable the group', default: true }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Group id, only provide it when needed.',
        examples: ['32d013f7-b6d8-46c8-99d3-016307fa66c0'],
        default: '{autogenerated}',
      }),
    ),
    properties: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.String({ description: 'Property name', examples: ['os'] }),
          value: Type.Any({
            description: 'Property value (can be a string or JSON object)',
            examples: ['debian10'],
          }),
        }),
        { description: 'Group properties' },
      ),
    ),
    query: Type.Optional(
      Type.Object(
        {
          composition: Type.Optional(
            Type.Union([Type.Literal('and'), Type.Literal('or')], {
              description: 'Boolean operator to use between each  `where` criteria.',
              examples: ['and'],
              default: 'and',
            }),
          ),
          select: Type.Optional(
            Type.String({
              description:
                'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
              default: 'node',
            }),
          ),
          where: Type.Optional(
            Type.Array(
              Type.Object({
                attribute: Type.Optional(
                  Type.String({ description: 'Attribute to compare', examples: ['OS'] }),
                ),
                comparator: Type.Optional(
                  Type.String({ description: 'Comparator to use', examples: ['eq'] }),
                ),
                objectType: Type.Optional(
                  Type.String({ description: 'Type of the object', examples: ['node'] }),
                ),
                value: Type.Optional(
                  Type.String({ description: 'Value to compare against', examples: ['Linux'] }),
                ),
              }),
              { description: 'List of criteria' },
            ),
          ),
        },
        {
          description: 'The criteria defining the group. If not provided, the group will be empty.',
        },
      ),
    ),
    source: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The id of the group the clone will be based onto. If this parameter if provided,  the new group will be a clone of this source. Other value will override values from the source.',
        examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
      }),
    ),
  },
  { ref: 'group-new' },
)

export type GroupNew = Static<typeof GroupNewSchema>

export const GroupUpdateSchema = Type.Object(
  {
    category: Type.Optional(
      Type.String({
        format: 'uuid',
        description: "Id of the new group's category",
        examples: ['e17ecf6a-a9f2-44de-a97c-116d24d30ff4'],
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Group description', examples: ['Documentation for the group'] }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Name of the group', examples: ['Ubuntu 18.04 nodes'] }),
    ),
    dynamic: Type.Optional(
      Type.Boolean({
        description: 'Should the group be dynamically refreshed (if not, it is a static group)',
        default: true,
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Enable or disable the group', default: true }),
    ),
    query: Type.Optional(
      Type.Object(
        {
          composition: Type.Optional(
            Type.Union([Type.Literal('and'), Type.Literal('or')], {
              description: 'Boolean operator to use between each  `where` criteria.',
              examples: ['and'],
              default: 'and',
            }),
          ),
          select: Type.Optional(
            Type.String({
              description:
                'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
              default: 'node',
            }),
          ),
          where: Type.Optional(
            Type.Array(
              Type.Object({
                attribute: Type.Optional(
                  Type.String({ description: 'Attribute to compare', examples: ['OS'] }),
                ),
                comparator: Type.Optional(
                  Type.String({ description: 'Comparator to use', examples: ['eq'] }),
                ),
                objectType: Type.Optional(
                  Type.String({ description: 'Type of the object', examples: ['node'] }),
                ),
                value: Type.Optional(
                  Type.String({ description: 'Value to compare against', examples: ['Linux'] }),
                ),
              }),
              { description: 'List of criteria' },
            ),
          ),
        },
        {
          description: 'The criteria defining the group. If not provided, the group will be empty.',
        },
      ),
    ),
  },
  { ref: 'group-update' },
)

export type GroupUpdate = Static<typeof GroupUpdateSchema>

export const MethodParameterSchema = Type.Object(
  {
    constraints: Type.Object({
      allow_empty_string: Type.Boolean({
        description: 'can this parameter be empty ?',
        examples: [false],
      }),
      allow_whitespace_string: Type.Boolean({
        description:
          'can this parameter allow trailling/ending spaces, or even a full whitespace string ?',
        examples: [true],
      }),
      max_length: Type.Integer({ description: 'maximum size of a parameter', examples: [250] }),
      min_length: Type.Integer({ description: 'minimal size of a parameter', examples: [5] }),
      not_regex: Type.String({
        description: 'a regexp to invalidate this parameter',
        examples: ['^c.*'],
      }),
      regex: Type.String({ description: 'a regex to validate this parameter', examples: ['.*'] }),
      select: Type.Array(Type.String({ examples: ['!='] }), {
        description: 'List of items authorized for this parameter',
      }),
    }),
    description: Type.String({
      description: 'description of this parameter',
      examples: ['Name of a package to install'],
    }),
    name: Type.String({ description: 'Parameter name', examples: ['package'] }),
    typ: Type.String({
      description:
        'Type of the parameter, probably just a string for now, but can be a dsc "HereString"',
      examples: ['test'],
    }),
  },
  { ref: 'methodParameter' },
)

export type MethodParameter = Static<typeof MethodParameterSchema>

export const MethodsSchema = Type.Object(
  {
    agents: Type.Array(Type.String({ description: 'name of an agent', examples: ['dsc'] }), {
      description: 'List of agents compatible with this method',
    }),
    category: Type.String({
      description: 'category of this technique',
      examples: ['user_techniques'],
    }),
    condition: Type.Object(
      {
        parameter: Type.Optional(
          Type.String({
            description: 'id of the parameter used to generate condition',
            examples: ['package'],
          }),
        ),
        prefix: Type.Optional(
          Type.String({
            description: 'Prefix used to generate condition',
            examples: ['package_present'],
          }),
        ),
      },
      { description: 'condition generated by this method' },
    ),
    deprecated: Type.Object(
      {
        info: Type.Optional(
          Type.String({
            description: 'Information notice about the deprecation, especially how to replace it',
            examples: ['titi'],
          }),
        ),
        replacedBy: Type.Optional(
          Type.String({
            description: 'Id of the method replacing this method',
            examples: ['tutu'],
          }),
        ),
      },
      { description: 'Is this method deprecated ?' },
    ),
    desc: Type.String({
      description: 'description of this method',
      examples: ['Enforce the presence of a package'],
    }),
    documentation: Type.String({
      description: 'full documentation of this method',
      examples: ['toto'],
    }),
    id: Type.String({ description: 'method id', examples: ['package_present'] }),
    name: Type.String({ description: 'method name', examples: ['Package present'] }),
    parameters: Type.Array(MethodParameterSchema, { description: 'Parameters for this technique' }),
    version: Type.String({ description: 'version of this technique', examples: ['1.0'] }),
  },
  { ref: 'methods', description: 'List of available generic methods' },
)

export type Methods = Static<typeof MethodsSchema>

export const OsSchema = Type.Object(
  {
    fullName: Type.String({
      description: 'The long description name of the os',
      examples: ['Debian GNU/Linux 9 (stretch)'],
    }),
    name: Type.Union(
      [
        Type.Literal('debian'),
        Type.Literal('kali'),
        Type.Literal('ubuntu'),
        Type.Literal('redhat'),
        Type.Literal('centos'),
        Type.Literal('fedora'),
        Type.Literal('suse'),
        Type.Literal('oracle'),
        Type.Literal('scientific'),
        Type.Literal('slackware'),
        Type.Literal('xp'),
        Type.Literal('vista'),
        Type.Literal('seven'),
        Type.Literal('10'),
        Type.Literal('2000'),
        Type.Literal('2003'),
        Type.Literal('2008 r2'),
        Type.Literal('2012'),
        Type.Literal('2012 r2'),
        Type.Literal('2016'),
      ],
      { description: 'For Linux, a distribution, for Windows, the commercial name' },
    ),
    servicePack: Type.Optional(
      Type.String({ description: 'a service pack informationnal string' }),
    ),
    type: Type.Union([
      Type.Literal('linux'),
      Type.Literal('windows'),
      Type.Literal('solaris'),
      Type.Literal('aix'),
      Type.Literal('freebsd'),
      Type.Literal('unknown'),
    ]),
    version: Type.String({
      description: 'A string representation of the version',
      examples: [9.5],
    }),
  },
  { ref: 'os' },
)

export type Os = Static<typeof OsSchema>

export const TimezoneSchema = Type.Object(
  {
    name: Type.String({ description: 'The standard name of the timezone', examples: ['CEST'] }),
    offset: Type.String({
      description: 'Timezone offset compared to UTC, in +/-HHMM format',
      examples: [200],
    }),
  },
  { ref: 'timezone', description: 'Timezone information of the node.' },
)

export type Timezone = Static<typeof TimezoneSchema>

export const NodeAddSchema = Type.Array(
  Type.Object({
    agentKey: Type.Optional(AgentKeySchema),
    hostname: Type.String({
      description: 'The fully qualified name of the node',
      examples: ['my.node.hostname.local'],
    }),
    id: Type.String({
      description: 'The Rudder node unique identifier in /opt/rudder/etc/uuid.hive',
      examples: ['378740d3-c4a9-4474-8485-478e7e52db52'],
    }),
    ipAddresses: Type.Array(Type.String({ examples: ['192.168.180.90'] }), {
      description: 'an array of IPs.',
    }),
    machineType: Type.Union(
      [
        Type.Literal('vmware'),
        Type.Literal('physical'),
        Type.Literal('vm'),
        Type.Literal('solariszone'),
        Type.Literal('qemu'),
        Type.Literal('xen'),
        Type.Literal('aixlpar'),
        Type.Literal('hyperv'),
        Type.Literal('bsdjail'),
      ],
      { description: 'The kind of machine for the node (use vm for a generic VM)' },
    ),
    os: OsSchema,
    policyMode: Type.Optional(
      Type.Union([Type.Literal('enforce'), Type.Literal('audit')], {
        description:
          'The policy mode for the node. Can only be specified when status=accepted. If not specified, the default (global) mode will be used',
      }),
    ),
    policyServerId: Type.Optional(
      Type.String({
        description: 'The policy server ID for that node. By default, "root"',
        examples: ['root'],
      }),
    ),
    properties: Type.Array(
      Type.Object({
        name: Type.String({ description: 'Property name', examples: ['datacenter'] }),
        value: Type.Any({
          description: 'Property value (can be a string or JSON object)',
          examples: ['AMS2'],
        }),
      }),
      { description: 'Node properties (either set by user or filled by third party sources)' },
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('enabled'),
          Type.Literal('ignored'),
          Type.Literal('empty-policies'),
          Type.Literal('initializing'),
          Type.Literal('preparing-eol'),
        ],
        {
          description:
            'Node lifecycle state. Can only be specified when status=accepted. If not specified, enable is used',
        },
      ),
    ),
    status: Type.Union([Type.Literal('accepted'), Type.Literal('pending')], {
      description: 'Target status of the node',
    }),
    timezone: Type.Optional(TimezoneSchema),
  }),
  { ref: 'node-add' },
)

export type NodeAdd = Static<typeof NodeAddSchema>

export const NodeFullSchema = Type.Object(
  {
    accounts: Type.Optional(
      Type.Array(Type.String({ description: 'User present on the system', examples: ['root'] }), {
        description: 'User accounts declared in the node',
      }),
    ),
    architectureDescription: Type.Optional(
      Type.String({
        description: 'Information about CPU architecture (32/64 bits)',
        examples: ['x86_64'],
      }),
    ),
    bios: Type.Optional(
      Type.Object(
        {
          description: Type.Optional(
            Type.String({
              description: 'System provided description of the BIOS (long name)',
              examples: ['FIXME'],
            }),
          ),
          editor: Type.Optional(
            Type.String({ description: 'BIOS editor', examples: ['innotek GmbH'] }),
          ),
          name: Type.Optional(Type.String({ description: 'BIOS name', examples: ['VirtualBox'] })),
          quantity: Type.Optional(
            Type.Integer({ description: 'Number of BIOS on the machine', examples: [1] }),
          ),
          releaseDate: Type.Optional(
            Type.String({
              description: 'Release date of the BIOS',
              examples: ['2006-12-01 00:00:00+0000'],
            }),
          ),
          version: Type.Optional(Type.String({ description: 'BIOS version', examples: ['1.2.3'] })),
        },
        { description: 'BIOS information' },
      ),
    ),
    controllers: Type.Optional(
      Type.Array(
        Type.Object({
          description: Type.Optional(
            Type.String({ description: 'System provided description of the controller' }),
          ),
          manufacturer: Type.Optional(Type.String({ description: 'Controller manufacturer' })),
          name: Type.Optional(Type.String({ description: 'Controller name' })),
          quantity: Type.Optional(
            Type.Integer({ description: 'Quantity of that controller', examples: [1] }),
          ),
          type: Type.Optional(Type.String({ description: 'Controller type' })),
        }),
        { description: 'Physical controller information' },
      ),
    ),
    description: Type.Optional(
      Type.String({
        description: 'A human intended description of the node (not used)',
        examples: [''],
      }),
    ),
    environmentVariables: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(
            Type.String({ description: 'Environment variable name', examples: ['LANG'] }),
          ),
          value: Type.Optional(
            Type.String({ description: 'Environment variable value', examples: ['en_US.UTF-8'] }),
          ),
        }),
        { description: 'Environment variables defined on the node in the context of the agent' },
      ),
    ),
    fileSystems: Type.Optional(
      Type.Array(
        Type.Object({
          description: Type.Optional(
            Type.String({ description: 'Description of the file system' }),
          ),
          fileCount: Type.Optional(
            Type.Integer({ description: 'Number of files', examples: [1456] }),
          ),
          freeSpace: Type.Optional(
            Type.Integer({ description: 'Free space remaining', examples: [3487] }),
          ),
          mountPoint: Type.Optional(
            Type.String({ description: 'Mount point', examples: ['/srv'] }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Type of file system (`ext4`, `swap`, etc.)',
              examples: ['ext4'],
            }),
          ),
          totalSpace: Type.Optional(
            Type.Integer({ description: 'Total space', examples: [208869] }),
          ),
        }),
        { description: 'File system declared on the node' },
      ),
    ),
    hostname: Type.String({
      description: 'Fully qualified name of the node',
      examples: ['node1.example.com'],
    }),
    id: Type.String({
      description: 'Unique id of the node',
      examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
    }),
    ipAddresses: Type.Array(
      Type.String({ description: 'IP of the node', examples: ['192.168.23.45'] }),
      { description: 'IP addresses of the node (IPv4 and IPv6)' },
    ),
    lastInventoryDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Date and time of the latest generated inventory, if one is available (node time). Up to API v11, format was: "YYYY-MM-dd HH:mm"',
        examples: ['2020-02-29T10:11:32Z'],
      }),
    ),
    lastRunDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Date and time of the latest run, if one is available (node time). Up to API v11, format was: "YYYY-MM-dd HH:mm"',
        examples: ['2020-02-29T14:48:28Z'],
      }),
    ),
    machine: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({ description: 'Rudder unique identifier for the machine' }),
          ),
          manufacturer: Type.Optional(
            Type.String({
              description: 'Information about machine manufacturer',
              examples: ['innotek GmbH'],
            }),
          ),
          provider: Type.Optional(
            Type.String({
              description: 'In the case of VM, the VM technology',
              examples: ['vbox'],
            }),
          ),
          serialNumber: Type.Optional(
            Type.String({
              description: 'If available, a unique identifier provided by the machine',
              examples: ['ece12459-2b90-49c9-ab1e-72e38f797421'],
            }),
          ),
          type: Type.Optional(
            Type.Union([Type.Literal('Physical'), Type.Literal('Virtual')], {
              description: 'Type of the machine',
              examples: ['Virtual'],
            }),
          ),
        },
        { description: 'Information about the underlying machine' },
      ),
    ),
    managementTechnology: Type.Array(
      Type.Object({
        capabilities: Type.Optional(
          Type.Array(
            Type.String({
              description:
                'Special capacities of the agent, like parsing xml or yaml, support of advanced acl, etc.',
              examples: ['xml'],
            }),
            { description: 'List of agent capabilities' },
          ),
        ),
        name: Type.String({ description: 'Agent name', examples: ['Rudder'] }),
        nodeKind: Type.Optional(
          Type.String({
            description:
              'kind of node for the management engine, like `root`, `relay`, `node`, `root-component`',
            examples: ['node'],
          }),
        ),
        rootComponents: Type.Optional(
          Type.Array(
            Type.String({
              description: 'A role that node fulfills in management technology',
              examples: ['rudder-db'],
            }),
            { description: 'Roles fulfilled by the agent' },
          ),
        ),
        version: Type.Optional(
          Type.String({ description: 'Agent version', examples: ['6.0.3.release-1.EL.7'] }),
        ),
        value: Type.Unknown(),
      }),
      { description: 'Management agents running on the node' },
    ),
    managementTechnologyDetails: Type.Optional(
      Type.Object(
        {
          cfengineKeys: Type.Optional(
            Type.Array(
              Type.String({
                description: 'Certificate (or public key for <6.0 agents) used by the agent',
                examples: [
                  '-----BEGIN CERTIFICATE-----\\nMIIFqDCC[...]3tALNn\\n-----END CERTIFICATE-----',
                ],
              }),
              { description: 'Certificates used by the agent' },
            ),
          ),
          cfengineUser: Type.Optional(
            Type.String({
              description: 'Local user account used by the agent',
              examples: ['root'],
            }),
          ),
        },
        { description: 'Additional information about management technology' },
      ),
    ),
    memories: Type.Optional(
      Type.Array(
        Type.Object(
          {
            capacity: Type.Optional(
              Type.Integer({ description: 'Size of modules', examples: [2] }),
            ),
            caption: Type.Optional(
              Type.String({ description: 'Manufacturer provided information about the module' }),
            ),
            description: Type.Optional(Type.String({ description: 'System provided description' })),
            name: Type.Optional(
              Type.String({ description: 'Name of the memory slot or memory module' }),
            ),
            quantity: Type.Optional(
              Type.String({ description: 'Number of modules in that slot', examples: [1] }),
            ),
            serialNumber: Type.Optional(
              Type.String({ description: 'Serial number of the module' }),
            ),
            slotNumber: Type.Optional(Type.Integer({ description: 'Slot number', examples: [3] })),
            speed: Type.Optional(
              Type.Integer({ description: 'Memory speed (frequency)', examples: [1066] }),
            ),
            type: Type.Optional(Type.String({ description: 'Memory slot type' })),
          },
          { description: 'Memory slots' },
        ),
        { description: 'Memory slots' },
      ),
    ),
    networkInterfaces: Type.Optional(
      Type.Array(
        Type.Object({
          dhcpServer: Type.Optional(
            Type.String({
              description: 'DHCP server managing that network interface',
              examples: ['192.168.34.5'],
            }),
          ),
          ipAddresses: Type.Optional(
            Type.Array(Type.String({ description: 'IP address', examples: ['192.168.76.4'] }), {
              description: 'IP addresses of the network interface',
            }),
          ),
          macAddress: Type.Optional(
            Type.String({
              description: 'MAC address of the network interface',
              examples: ['08:00:27:6f:5c:14'],
            }),
          ),
          mask: Type.Optional(
            Type.Array(
              Type.String({ description: 'Network interface mask', examples: ['255.255.255.0'] }),
            ),
          ),
          name: Type.Optional(
            Type.String({ description: 'Interface name (for ex "eth0")', examples: ['eth0'] }),
          ),
          speed: Type.Optional(
            Type.String({
              description: 'Information about synchronization speed',
              examples: ['1000'],
            }),
          ),
          status: Type.Optional(
            Type.String({
              description: 'network interface status (enabled or not, up or down)',
              examples: ['Up'],
            }),
          ),
          type: Type.Optional(
            Type.String({
              description: 'Information about the type of network interface',
              examples: ['ethernet'],
            }),
          ),
        }),
        { description: 'Detailed information about registered network interfaces on the node' },
      ),
    ),
    os: Type.Optional(
      Type.Object(
        {
          fullName: Type.String({
            description: 'Full operating system name',
            examples: ['CentOS Linux release 7.6.1810 (Core)'],
          }),
          kernelVersion: Type.String({
            description: 'Version of the OS kernel',
            examples: ['3.10.0-957.1.3.el7.x86_64'],
          }),
          name: Type.String({
            description: 'Operating system name (distribution on Linux, etc.)',
            examples: ['Centos'],
          }),
          servicePack: Type.Optional(
            Type.String({
              description: 'If relevant, the service pack of the OS',
              examples: ['3'],
            }),
          ),
          type: Type.Union(
            [
              Type.Literal('Windows'),
              Type.Literal('Linux'),
              Type.Literal('AIX'),
              Type.Literal('FreeBSD'),
            ],
            { description: 'Family of the OS', examples: ['Linux'] },
          ),
          version: Type.String({ description: 'OS version', examples: ['7.6.1810'] }),
        },
        { description: 'Information about the operating system' },
      ),
    ),
    policyMode: Type.Optional(
      Type.Union([Type.Literal('enforce'), Type.Literal('audit'), Type.Literal('default')], {
        description: 'Rudder policy mode for the node (`default` follows the global configuration)',
        examples: ['audit'],
      }),
    ),
    policyServerId: Type.String({
      description: 'Rudder policy server managing the node',
      examples: ['root'],
    }),
    ports: Type.Optional(
      Type.Array(
        Type.Object({
          description: Type.Optional(
            Type.String({ description: 'System provided description of the port' }),
          ),
          name: Type.Optional(Type.String({ description: 'Port name' })),
          quantity: Type.Optional(
            Type.Integer({ description: 'Quantity of similar ports', examples: [1] }),
          ),
          type: Type.Optional(Type.String({ description: 'Port type' })),
        }),
        { description: 'Physical port information objects' },
      ),
    ),
    processes: Type.Optional(
      Type.Array(
        Type.Object(
          {
            cpuUsage: Type.Optional(
              Type.Integer({
                description: 'CPU used by the process (at inventory time)',
                examples: [1],
              }),
            ),
            description: Type.Optional(
              Type.String({ description: 'System provided description about the process' }),
            ),
            memory: Type.Optional(
              Type.Number({
                description: 'Memory allocated to the process (at inventory time)',
                examples: [0.4000000059604645],
              }),
            ),
            name: Type.Optional(
              Type.String({
                description: 'Process name',
                examples: ['/usr/sbin/httpd -DFOREGROUND'],
              }),
            ),
            pid: Type.Optional(
              Type.Integer({ description: 'PID of the process', examples: [3576] }),
            ),
            started: Type.Optional(
              Type.String({
                format: 'date',
                description: 'Started date and time of the process',
                examples: ['2020-02-29 00:24'],
              }),
            ),
            tty: Type.Optional(
              Type.String({ description: 'TTY to which the process is', examples: ['?'] }),
            ),
            user: Type.Optional(
              Type.String({
                description: 'User account who started the process',
                examples: ['apache'],
              }),
            ),
            virtualMemory: Type.Optional(
              Type.Integer({
                description: 'Virtual memory allocated to the process (at inventory time)',
                examples: [4380],
              }),
            ),
          },
          { description: 'Process information' },
        ),
        { description: 'Process running (at inventory time)' },
      ),
    ),
    processors: Type.Optional(
      Type.Array(
        Type.Object({
          arch: Type.Optional(Type.String({ description: 'CPU architecture', examples: ['i386'] })),
          core: Type.Optional(
            Type.Integer({ description: 'Number of core for that CPU', examples: [1] }),
          ),
          cpuid: Type.Optional(Type.String({ description: 'Identifier of the CPU' })),
          description: Type.Optional(
            Type.String({ description: 'System provided description of the CPU' }),
          ),
          externalClock: Type.Optional(
            Type.String({ description: 'External clock used by the CPU' }),
          ),
          familyName: Type.Optional(Type.String({ description: 'CPU family' })),
          manufacturer: Type.Optional(
            Type.String({ description: 'CPU manufacturer', examples: ['Intel'] }),
          ),
          model: Type.Optional(Type.Integer({ description: 'CPU model', examples: [158] })),
          name: Type.Optional(
            Type.String({
              description: 'CPU name',
              examples: ['Intel(R) Core(TM) i7-7700HQ CPU @ 2.80GHz'],
            }),
          ),
          quantity: Type.Optional(
            Type.Integer({ description: 'Number of CPU with these features', examples: [1] }),
          ),
          speed: Type.Optional(
            Type.Integer({ description: 'Speed (frequency) of the CPU', examples: [2800] }),
          ),
          stepping: Type.Optional(
            Type.Integer({
              description: 'Stepping or power management information',
              examples: [9],
            }),
          ),
          thread: Type.Optional(
            Type.Integer({ description: 'Number of thread by core for the CPU', examples: [1] }),
          ),
        }),
        { description: 'CPU information' },
      ),
    ),
    properties: Type.Array(
      Type.Object({
        name: Type.String({ description: 'Property name', examples: ['datacenter'] }),
        value: Type.Any({
          description: 'Property value (can be a string or JSON object)',
          examples: ['AMS2'],
        }),
      }),
      { description: 'Node properties (either set by user or filled by third party sources)' },
    ),
    ram: Type.Optional(Type.Integer({ description: 'Size of RAM in MB' })),
    slots: Type.Optional(
      Type.Array(
        Type.Object({
          description: Type.Optional(
            Type.String({ description: 'System provided description of the slots' }),
          ),
          name: Type.Optional(Type.String({ description: 'Slot name or identifier' })),
          quantity: Type.Optional(Type.Integer({ description: 'Quantity of similar slots' })),
          status: Type.Optional(Type.String({ description: 'Slot status (used, powered, etc)' })),
        }),
        { description: 'Physical extension slot information' },
      ),
    ),
    software: Type.Optional(
      Type.Array(
        Type.Object({
          description: Type.Optional(
            Type.String({
              description: 'A description of the software',
              examples: ['A library for getting files from web servers'],
            }),
          ),
          editor: Type.Optional(
            Type.String({ description: 'Editor of the software', examples: ['CentOS'] }),
          ),
          license: Type.Optional(
            Type.Object(
              {
                description: Type.Optional(Type.String({ description: 'License description' })),
                expirationDate: Type.Optional(
                  Type.String({ format: 'date', description: 'License expiration date' }),
                ),
                name: Type.Optional(Type.String({ description: 'License name' })),
                oem: Type.Optional(
                  Type.String({ description: 'Is this an OEM license (and information)' }),
                ),
                productId: Type.Optional(
                  Type.String({ description: 'License product identifier' }),
                ),
                productKey: Type.Optional(Type.String({ description: 'License key' })),
              },
              { description: 'Information about the license' },
            ),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Name of the software (as reported by the node)',
              examples: ['libcurl'],
            }),
          ),
          releaseDate: Type.Optional(
            Type.String({ format: 'date', description: 'Release date of the software' }),
          ),
          version: Type.Optional(
            Type.String({
              description: 'Version of the software',
              examples: ['7.29.0-54.el7_7.2'],
            }),
          ),
        }),
        { description: 'Software installed on the node (can have thousands items)' },
      ),
    ),
    softwareUpdate: Type.Optional(
      Type.Array(
        Type.Object({
          arch: Type.Optional(Type.String({ description: 'CPU architecture of the update' })),
          description: Type.Optional(
            Type.String({ description: 'details about the content of the update, if available' }),
          ),
          from: Type.Optional(Type.String({ description: 'tool that discovered that update' })),
          ids: Type.Optional(
            Type.Array(
              Type.String({
                description:
                  'Related identifiers, can be CVE number, vendor-specific advisory (RHSA, etc.)',
              }),
            ),
          ),
          kind: Type.Optional(
            Type.Union(
              [
                Type.Literal('none'),
                Type.Literal('security'),
                Type.Literal('defect'),
                Type.Literal('enhancement'),
                Type.Literal('other'),
              ],
              { description: 'if available, kind of patch provided by that update, else none' },
            ),
          ),
          name: Type.Optional(Type.String({ description: 'name of software that can be updated' })),
          severity: Type.Optional(
            Type.Union(
              [
                Type.Literal('critical'),
                Type.Literal('high'),
                Type.Literal('moderate'),
                Type.Literal('low'),
                Type.Literal('other'),
              ],
              { description: 'if available, the severity of the update' },
            ),
          ),
          source: Type.Optional(
            Type.String({ description: 'information about the source providing that update' }),
          ),
          version: Type.Optional(Type.String({ description: 'available version for software' })),
        }),
        { description: 'Software that can be updated on that machine' },
      ),
    ),
    sound: Type.Optional(
      Type.Array(
        Type.Object({
          description: Type.Optional(
            Type.String({ description: 'System provided description of the sound card' }),
          ),
          name: Type.Optional(Type.String({ description: 'Sound card name' })),
          quantity: Type.Optional(
            Type.Integer({ description: 'Quantity of similar sound cards', examples: [1] }),
          ),
        }),
        { description: 'Sound card information' },
      ),
    ),
    status: Type.Union(
      [Type.Literal('pending'), Type.Literal('accepted'), Type.Literal('deleted')],
      { description: 'Status of the node', examples: ['accepted'] },
    ),
    storage: Type.Optional(
      Type.Array(
        Type.Object({
          description: Type.Optional(
            Type.String({ description: 'System provided information about the storage' }),
          ),
          firmware: Type.Optional(
            Type.String({ description: 'Storage firmware information', examples: ['10'] }),
          ),
          manufacturer: Type.Optional(Type.String({ description: 'Storage manufacturer' })),
          model: Type.Optional(
            Type.String({ description: 'Storage model', examples: ['VBOXHARDDISK'] }),
          ),
          name: Type.Optional(Type.String({ description: 'Storage name', examples: ['sda'] })),
          quantity: Type.Optional(
            Type.Integer({ description: 'Quantity of similar storage', examples: [1] }),
          ),
          serialNumber: Type.Optional(
            Type.String({ description: 'Storage serial number', examples: ['000a1954'] }),
          ),
          size: Type.Optional(
            Type.Integer({ description: 'Storage size in MB', examples: [85899] }),
          ),
          type: Type.Optional(Type.String({ description: 'Storage type', examples: ['disk'] })),
        }),
        { description: 'Storage (disks) information objects' },
      ),
    ),
    timezone: Type.Optional(
      Type.Object({
        name: Type.String({ description: 'Timezone name', examples: ['UTC'] }),
        offset: Type.Optional(
          Type.String({ description: 'Timezone offset to UTC', examples: ['+0000'] }),
        ),
        value: Type.Unknown(),
      }),
    ),
    videos: Type.Optional(
      Type.Array(
        Type.Object({
          chipset: Type.Optional(
            Type.String({ description: 'information about video card chipset' }),
          ),
          description: Type.Optional(
            Type.String({ description: 'System provided description for that video card' }),
          ),
          memory: Type.Optional(
            Type.String({ description: 'Quantity of memory for that video card' }),
          ),
          name: Type.Optional(Type.String({ description: 'Video card name' })),
          quantity: Type.Optional(
            Type.Integer({ description: 'Quantity of similar video cards', examples: [1] }),
          ),
          resolution: Type.Optional(
            Type.String({ description: 'Resolution used by that video card at inventory time' }),
          ),
        }),
        { description: 'Video card information' },
      ),
    ),
    virtualMachines: Type.Optional(
      Type.Array(
        Type.Object({
          description: Type.Optional(
            Type.String({
              description: 'System provided description of the hosted virtual machine',
            }),
          ),
          memory: Type.Optional(
            Type.String({ description: 'Memory allocated to the hosted virtual machine' }),
          ),
          name: Type.Optional(Type.String({ description: 'Name of the hosted virtual machine' })),
          owner: Type.Optional(Type.String({ description: 'Owner of the hosted virtual machine' })),
          status: Type.Optional(
            Type.String({
              description: 'Status (up, starting, etc) of the hosted virtual machine',
            }),
          ),
          subsystem: Type.Optional(
            Type.String({ description: 'Technology of the hosted virtual machine' }),
          ),
          type: Type.Optional(Type.String({ description: 'Type of the hosted virtual machine' })),
          uuid: Type.Optional(
            Type.String({ description: 'Unique identifier of the hosted virtual machine' }),
          ),
          vcpu: Type.Optional(
            Type.String({
              description: 'Number of virtual CPU allocated to the hosted virtual machine',
            }),
          ),
        }),
        { description: 'Hosted virtual machine information' },
      ),
    ),
  },
  { ref: 'node-full' },
)

export type NodeFull = Static<typeof NodeFullSchema>

export const NodeInheritedPropertiesSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique id of the node',
      examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
    }),
    properties: Type.Array(
      Type.Object({
        hierarchy: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(
                Type.String({
                  description: 'in the case of a group, its identifier',
                  examples: ['9180b869-08a3-4173-9dd4-ab68f227e76c'],
                }),
              ),
              kind: Type.Union([Type.Literal('global'), Type.Literal('group')], {
                description: "The kind of object from which the property's value is inherited",
                examples: ['global'],
              }),
              name: Type.Optional(
                Type.String({
                  description: 'in the case of a group, its name',
                  examples: ['all centos7'],
                }),
              ),
              value: Type.String({
                description:
                  'a string representation of the value. If it was a json value, it will be escaped.',
                examples: ['{"array":[1,2],"object":{"parent":"value"},"string":"parent"}'],
              }),
            }),
            {
              description:
                'A description of the inheritance hierarchy for that property, with most direct parent at head and oldest one at tail',
            },
          ),
        ),
        name: Type.String({ description: 'Property name', examples: ['datacenter'] }),
        origval: Type.Optional(
          Type.Any({
            description:
              'The original value (ie, before overriding and inheritance resolution) for that node',
            examples: ['AMS2'],
          }),
        ),
        provider: Type.Optional(
          Type.Union(
            [
              Type.Literal('inherited'),
              Type.Literal('overridden'),
              Type.Literal('plugin name like datasources'),
            ],
            { description: 'Property provider (if the property is not a simple node property)' },
          ),
        ),
        value: Type.Any({
          description:
            'Resolved (ie, with inheritance and overriding done) property value (can be a string or JSON object)',
          examples: ['AMS2'],
        }),
      }),
      { description: 'Node properties (either set by user or filled by third party sources)' },
    ),
  },
  { ref: 'node-inherited-properties' },
)

export type NodeInheritedProperties = Static<typeof NodeInheritedPropertiesSchema>

export const NodeSettingsSchema = Type.Object(
  {
    agentKey: Type.Optional(AgentKeySchema),
    policyMode: Type.Optional(
      Type.Union([Type.Literal('audit'), Type.Literal('enforce'), Type.Literal('default')], {
        description:
          'In which mode the node will apply its configuration policy. Use `default` to use the global mode.',
        examples: ['audit'],
      }),
    ),
    properties: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.String({ description: 'Property name', examples: ['datacenter'] }),
          value: Type.Any({
            description: 'Property value (can be a string or JSON object)',
            examples: ['AMS2'],
          }),
        }),
      ),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('enabled'),
          Type.Literal('ignored'),
          Type.Literal('empty-policies'),
          Type.Literal('initializing'),
          Type.Literal('preparing-eol'),
        ],
        {
          description:
            'The node life cycle state. See [dedicated doc](https://docs.rudder.io/reference/current/usage/advanced_node_management.html#node-lifecycle) for more information.',
          examples: ['enabled'],
        },
      ),
    ),
  },
  { ref: 'node-settings' },
)

export type NodeSettings = Static<typeof NodeSettingsSchema>

export const ParameterSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Description of the parameter',
        examples: ['Default inform message put in footer of managed files by Rudder'],
      }),
    ),
    id: Type.String({
      description: 'Name of the parameter',
      examples: ['rudder_file_edit_footer'],
    }),
    overridable: Type.Optional(
      Type.Boolean({
        description: 'Is the global parameter overridable by node',
        examples: [false],
      }),
    ),
    value: Type.Optional(
      Type.Any({
        description: 'Value of the parameter',
        examples: ['### End of file managed by Rudder ###'],
      }),
    ),
  },
  { ref: 'parameter' },
)

export type Parameter = Static<typeof ParameterSchema>

export const RuleTargetSchema = Type.Union(
  [
    Type.Literal('special:all'),
    Type.Literal('special:all_exceptPolicyServers'),
    Type.Literal('special:all_policyServers'),
    Type.Literal('policyServer:${policyServerId}'),
    Type.Literal('group:${nodeGroupId}'),
  ],
  {
    ref: 'rule-target',
    description: 'Node and special groups targeted by that rule',
    examples: ['policyServer:root'],
  },
)

export type RuleTarget = Static<typeof RuleTargetSchema>

export const RuleTargetsSchema = Type.Array(
  Type.Object(
    {
      exclude: Type.Object(
        { or: Type.Optional(Type.Array(RuleTargetSchema)) },
        { description: 'list of groups to exclude from rule application' },
      ),
      include: Type.Object(
        { or: Type.Optional(Type.Array(RuleTargetSchema)) },
        { description: 'list of groups to include in rule application' },
      ),
    },
    {
      examples: [
        {
          exclude: { or: ['policyServer:root', 'group:cd377524-808b-4b42-8724-6ef308efeac7'] },
          include: { or: ['special:all'] },
        },
      ],
    },
  ),
  { ref: 'rule-targets', description: 'Node and special groups targeted by that rule' },
)

export type RuleTargets = Static<typeof RuleTargetsSchema>

export const RuleSchema = Type.Object(
  {
    directives: Type.Optional(
      Type.Array(Type.String({ description: 'Directive id' }), {
        description: 'Directives linked to the rule',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Rule name', examples: ['Security policy'] }),
    ),
    enabled: Type.Optional(Type.Boolean({ description: 'Is the rule enabled', examples: [true] })),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Rule id',
        examples: ['0c1713ae-cb9d-4f7b-abda-ca38c5d643ea'],
      }),
    ),
    longDescription: Type.Optional(
      Type.String({
        description: 'Rule documentation',
        examples: ['This rules should be applied to all Linux nodes required basic hardening'],
      }),
    ),
    shortDescription: Type.Optional(
      Type.String({
        description: 'One line rule description',
        examples: ['Baseline applying CIS guidelines'],
      }),
    ),
    system: Type.Optional(
      Type.Boolean({ description: 'If true it is an internal Rudder rule', examples: [false] }),
    ),
    tags: Type.Optional(
      Type.Array(
        Type.Object(
          {
            name: Type.Optional(
              Type.String({ description: 'Value of the `name` key', examples: ['value'] }),
            ),
          },
          { examples: [{ customer: 'MyCompany' }] },
        ),
      ),
    ),
    targets: Type.Optional(RuleTargetsSchema),
  },
  { ref: 'rule' },
)

export type Rule = Static<typeof RuleSchema>

export const RuleCategorySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Rules category description',
        examples: ['Baseline applying CIS guidelines'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Rule category id, only provide it when needed.',
        examples: ['32d013f7-b6d8-46c8-99d3-016307fa66c0'],
        default: '{autogenerated}',
      }),
    ),
    name: Type.String({
      description: 'Name of the rule category',
      examples: ['Security policies'],
    }),
    parent: Type.String({
      format: 'uuid',
      description: 'The parent category of the rules',
      examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
    }),
  },
  { ref: 'rule-category' },
)

export type RuleCategory = Static<typeof RuleCategorySchema>

export const RuleCategoryUpdateSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Rules category description',
        examples: ['Baseline applying CIS guidelines'],
      }),
    ),
    name: Type.String({
      description: 'Name of the rule category',
      examples: ['Security policies'],
    }),
    parent: Type.String({
      format: 'uuid',
      description: 'The parent category of the rules',
      examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
    }),
  },
  { ref: 'rule-category-update' },
)

export type RuleCategoryUpdate = Static<typeof RuleCategoryUpdateSchema>

export const RuleNewSchema = Type.Object(
  {
    category: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The parent category id. If provided, the new rule will be in this parent category',
        examples: ['38e0c6ea-917f-47b8-82e0-e6a1d3dd62ca'],
      }),
    ),
    directives: Type.Optional(
      Type.Array(Type.String({ description: 'Directive id' }), {
        description: 'Directives linked to the rule',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Rule name', examples: ['Security policy'] }),
    ),
    enabled: Type.Optional(Type.Boolean({ description: 'Is the rule enabled', examples: [true] })),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Rule id',
        examples: ['0c1713ae-cb9d-4f7b-abda-ca38c5d643ea'],
      }),
    ),
    longDescription: Type.Optional(
      Type.String({
        description: 'Rule documentation',
        examples: ['This rules should be applied to all Linux nodes required basic hardening'],
      }),
    ),
    shortDescription: Type.Optional(
      Type.String({
        description: 'One line rule description',
        examples: ['Baseline applying CIS guidelines'],
      }),
    ),
    source: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The id of the rule the clone will be based onto. If this parameter if provided, the new rule will be a clone of this source. Other value will override values from the source.',
        examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
      }),
    ),
    system: Type.Optional(
      Type.Boolean({ description: 'If true it is an internal Rudder rule', examples: [false] }),
    ),
    tags: Type.Optional(
      Type.Array(
        Type.Object(
          {
            name: Type.Optional(
              Type.String({ description: 'Value of the `name` key', examples: ['value'] }),
            ),
          },
          { examples: [{ customer: 'MyCompany' }] },
        ),
      ),
    ),
    targets: Type.Optional(RuleTargetsSchema),
  },
  { ref: 'rule-new' },
)

export type RuleNew = Static<typeof RuleNewSchema>

export const RuleWithCategorySchema = Type.Object(
  {
    category: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The parent category id.',
        examples: ['38e0c6ea-917f-47b8-82e0-e6a1d3dd62ca'],
      }),
    ),
    directives: Type.Optional(
      Type.Array(Type.String({ description: 'Directive id' }), {
        description: 'Directives linked to the rule',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Rule name', examples: ['Security policy'] }),
    ),
    enabled: Type.Optional(Type.Boolean({ description: 'Is the rule enabled', examples: [true] })),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Rule id',
        examples: ['0c1713ae-cb9d-4f7b-abda-ca38c5d643ea'],
      }),
    ),
    longDescription: Type.Optional(
      Type.String({
        description: 'Rule documentation',
        examples: ['This rules should be applied to all Linux nodes required basic hardening'],
      }),
    ),
    shortDescription: Type.Optional(
      Type.String({
        description: 'One line rule description',
        examples: ['Baseline applying CIS guidelines'],
      }),
    ),
    system: Type.Optional(
      Type.Boolean({ description: 'If true it is an internal Rudder rule', examples: [false] }),
    ),
    tags: Type.Optional(
      Type.Array(
        Type.Object(
          {
            name: Type.Optional(
              Type.String({ description: 'Value of the `name` key', examples: ['value'] }),
            ),
          },
          { examples: [{ customer: 'MyCompany' }] },
        ),
      ),
    ),
    targets: Type.Optional(RuleTargetsSchema),
  },
  { ref: 'rule-with-category' },
)

export type RuleWithCategory = Static<typeof RuleWithCategorySchema>

export const SecretsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The description of the secret to identify it more easily',
        examples: ['Password of my super secret user account'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the secret used as a reference on the value',
        examples: ['secret-password'],
      }),
    ),
    value: Type.Optional(
      Type.String({
        description: 'The value of the secret it will not be exposed in the interface',
        examples: ['nj-k;EO32!kFWewn2Nk,u'],
      }),
    ),
  },
  { ref: 'secrets' },
)

export type Secrets = Static<typeof SecretsSchema>

export const TechniquesSchema = Type.Array(EditorTechniqueSchema, { ref: 'techniques' })

export type Techniques = Static<typeof TechniquesSchema>

export const TechniquesResourcesSchema = Type.Array(
  Type.Object({
    name: Type.Optional(
      Type.String({ description: "Resource's name", examples: ['apply-policy.robot'] }),
    ),
    state: Type.Optional(
      Type.String({ description: 'State of the resource', examples: ['untouched'] }),
    ),
  }),
  { ref: 'techniques-resources' },
)

export type TechniquesResources = Static<typeof TechniquesResourcesSchema>

export const TechniquesRevisionsSchema = Type.Array(
  Type.Object({
    author: Type.String({ description: "Commit's author", examples: ['admin'] }),
    date: Type.String({ description: "Commit's date", examples: ['2022-06-14T16:20:40+02:00'] }),
    message: Type.String({
      description: "Commit's message",
      examples: ['Committing technique bar'],
    }),
    revision: Type.String({
      description: 'Revision ID',
      examples: ['6faf7e9c47f2c3a41784598b5acf2883bd4e1e08'],
    }),
  }),
  { ref: 'techniques-revisions' },
)

export type TechniquesRevisions = Static<typeof TechniquesRevisionsSchema>

export const TechniquesVersionsSchema = Type.Array(
  Type.Object(
    {
      name: Type.Optional(Type.String({ description: 'Technique name' })),
      versions: Type.Optional(
        Type.Array(Type.String({ description: 'Technique version' }), {
          description: 'Available versions for this technique',
        }),
      ),
    },
    { examples: [{ name: 'userManagement', version: ['1.0', '1.2', '3.0'] }] },
  ),
  { ref: 'techniques-versions' },
)

export type TechniquesVersions = Static<typeof TechniquesVersionsSchema>

export const UsersSchema = Type.Object(
  {
    isPreHahed: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description:
          'If you want to provide hashed password set this property to `true` otherwise we will hash the plain password and store the hash',
      }),
    ),
    password: Type.Optional(
      Type.String({
        description: 'this password will be hashed for you if the `isPreHashed` is set on false',
        examples: ['passwdWillBeStoredHashed'],
      }),
    ),
    role: Type.Optional(
      Type.Array(Type.String({ examples: ['user'] }), {
        description: "Defined user's permissions",
      }),
    ),
    username: Type.Optional(Type.String({ examples: ['John Doe'] })),
  },
  { ref: 'users' },
)

export type Users = Static<typeof UsersSchema>

export const ValidatedUserSchema = Type.Object(
  {
    isValidated: Type.Boolean({
      description: "whether the user's actions generate chanque-request or not",
    }),
    userExists: Type.Boolean({ description: 'whether the user exists in file or not' }),
    username: Type.String({ examples: ['John Do'] }),
  },
  { ref: 'validated-user', description: 'list of users with their workflow settings' },
)

export type ValidatedUser = Static<typeof ValidatedUserSchema>

export const ArchiveKindParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('full'),
        Type.Literal('groups'),
        Type.Literal('rules'),
        Type.Literal('directives'),
        Type.Literal('parameters'),
      ],
      { examples: ['full'] },
    ),
  ),
)
export const ChangeRequestIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ComplianceLevelParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const CompliancePercentPrecisionParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const DatasourceIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['test-data-source'] })),
)
export const DirectiveIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  ),
)
export const GroupCategoryIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      format: 'uuid',
      description: 'Group category id',
      examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
    }),
  ),
)
export const GroupIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  ),
)
export const IncludeParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ examples: ['minimal'], default: 'default' }))),
)
export const NodeCompositionParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('and'), Type.Literal('or')], { examples: ['and'], default: 'and' }),
    ),
  ),
)
export const NodeDeleteModeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('move'), Type.Literal('erase')], {
        examples: ['move'],
        default: 'move',
      }),
    ),
  ),
)
export const NodeIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })),
)
export const NodeIdsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.String({ examples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'], default: 'default' }),
    ),
  ),
)
export const NodeSelectParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'node' }))),
)
export const ParameterIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['rudder_file_edit_header'] })),
)
export const RuleCategoryIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      format: 'uuid',
      description: 'Rule category id',
      examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
    }),
  ),
)
export const RuleIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  ),
)
export const SecretNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SettingAllowedNetworksParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })),
)
export const SettingIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['global_policy_mode'] })),
)
export const TechniqueIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'Technique ID', examples: ['userManagement'] })),
)
export const TechniqueVersionParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ description: 'Technique version', examples: ['6.0'] })),
)
export const UsernameParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['JaneDoe'] })),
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
        toStandardSchemaV1(
          Type.String({
            examples: [
              'Start execution with config [20200218-112602-11ce4f64]\nHostname        M| State         Technique                 Component                 Key                Message 192.168.210.5   E| compliant     Common                    ncf Initialization                           Configuration library initialization was correct 192.168.210.5   E| compliant     Common                    Update                                       Policy and configuration library are already up to date. No action required. [...]\n## Summary ##################################################################### 90 components verified in 15 directives\n  => 62 components in Enforce mode\n      -> 48 compliant\n      -> 13 not-applicable\n      -> 1 error\n  => 28 components in Audit mode\n      -> 15 compliant\n      -> 3 not-applicable\n      -> 10 non-compliant\nExecution time: 8.89s ################################################################################',
            ],
          }),
        ),
      ),
    },
  },
  description: 'Agent output',
}
