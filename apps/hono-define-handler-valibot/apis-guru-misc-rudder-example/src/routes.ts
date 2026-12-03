import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AgentKeySchema = v.pipe(
  v.object({
    status: v.optional(
      v.pipe(
        v.picklist(['certified', 'undefined']),
        v.description(
          'Certification status of the security token (reset to `undefined` to trust a new certificate). If `certified`, inventory signature check will be enforced',
        ),
      ),
    ),
    value: v.pipe(
      v.string(),
      v.description(
        'Certificate (or public key for <6.0 agents) used by the agent. Be careful write a "\\n" after header line and before footer line, JSON does not keep formatting in string.',
      ),
      v.metadata({
        examples: ['-----BEGIN CERTIFICATE-----\nMIIFqDCC[...]3tALNn\n-----END CERTIFICATE-----'],
      }),
    ),
  }),
  v.description('Information about agent key or certificate'),
)

export type AgentKey = v.InferOutput<typeof AgentKeySchema>

export const ApiEndpointsSchema = v.array(
  v.pipe(
    v.partial(
      v.object({
        endpointName: v.pipe(
          v.string(),
          v.description('The endpoint name for key and its description for value'),
        ),
        httpVerb: v.any(),
      }),
    ),
    v.description(
      'objects with two fields, the first one has the endpoint name as key and its description as value, the second one has HTTP verb to use (GET, POST PUT, DELETE) as key and the supported version an API path for value.',
    ),
    v.metadata({
      examples: [
        "{ 'listAcceptedNodes': 'List all accepted nodes with configurable details level', 'GET': '[8,9,10,11,12,13] /nodes' }",
      ],
    }),
  ),
)

export type ApiEndpoints = v.InferOutput<typeof ApiEndpointsSchema>

export const ApiVersionSchema = v.partial(
  v.object({
    all: v.pipe(
      v.array(
        v.object({
          status: v.pipe(
            v.any(),
            v.description('Status of the API, either maintained or deprecated'),
            v.metadata({ examples: ['maintained'] }),
          ),
          version: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('API Version'),
            v.metadata({ examples: [12] }),
          ),
        }),
      ),
      v.description('List of API version and status'),
    ),
    latest: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Latest API version available'),
      v.metadata({ examples: [12] }),
    ),
  }),
)

export type ApiVersion = v.InferOutput<typeof ApiVersionSchema>

export const ApiVersionsSchema = v.partial(
  v.object({
    all: v.pipe(v.array(ApiVersionSchema), v.description('List of API version and status')),
    latest: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Latest API version available'),
      v.metadata({ examples: [12] }),
    ),
  }),
)

export type ApiVersions = v.InferOutput<typeof ApiVersionsSchema>

export const ColorSchema = v.object({
  alpha: v.pipe(
    v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
    v.description('percentage of opacity'),
    v.metadata({ examples: [0.5] }),
  ),
  blue: v.pipe(
    v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
    v.description('percentage of blue component'),
    v.metadata({ examples: [0.235] }),
  ),
  green: v.pipe(
    v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
    v.description('percentage of green component'),
    v.metadata({ examples: [0.01] }),
  ),
  red: v.pipe(
    v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
    v.description('percentage of red component'),
    v.metadata({ examples: [0.2] }),
  ),
})

export type Color = v.InferOutput<typeof ColorSchema>

export const LogoSchema = v.object({
  enable: v.pipe(v.boolean(), v.description('Whether the wide logo is displayed or not')),
})

export type Logo = v.InferOutput<typeof LogoSchema>

export const BrandingConfSchema = v.object({
  barColor: ColorSchema,
  displayBar: v.pipe(v.boolean(), v.description('Whether header bar is displayed or not')),
  displayBarLogin: v.pipe(
    v.boolean(),
    v.description('Whether header bar is displayed in login page or not'),
  ),
  displayLabel: v.pipe(
    v.boolean(),
    v.description("Whether header bar's label is displayed or not"),
  ),
  displayMotd: v.pipe(
    v.boolean(),
    v.description('Whether the message of the day is displayed in login page or not'),
  ),
  labelColor: ColorSchema,
  labelText: v.pipe(
    v.string(),
    v.description("The header bar's label title"),
    v.metadata({ examples: ['Production'] }),
  ),
  motd: v.pipe(
    v.string(),
    v.description('Message of the day in login page'),
    v.metadata({ examples: ['Welcome, please sign in:'] }),
  ),
  smallLogo: LogoSchema,
  wideLogo: LogoSchema,
})

export type BrandingConf = v.InferOutput<typeof BrandingConfSchema>

type CategoryType = { id: string; name: string; path: string; subcategories: CategoryType[] }

export const CategorySchema: v.GenericSchema<CategoryType> = v.object({
  id: v.pipe(
    v.string(),
    v.description('Category ID'),
    v.metadata({ examples: ['systemManagement'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description("Category's name"),
    v.metadata({ examples: ['User Techniques'] }),
  ),
  path: v.pipe(
    v.string(),
    v.description("category's path"),
    v.metadata({ examples: ['systemSettings/systemManagement'] }),
  ),
  subcategories: v.pipe(
    v.array(v.lazy(() => CategorySchema)),
    v.description('List of sub categories'),
    v.metadata({ examples: [[]] }),
  ),
})

export type Category = v.InferOutput<typeof CategorySchema>

export const CategoriesTreeSchema = v.object({
  id: v.pipe(v.string(), v.description('Category ID'), v.metadata({ examples: ['/'] })),
  name: v.pipe(v.string(), v.description("Category's name"), v.metadata({ examples: ['/'] })),
  path: v.pipe(v.string(), v.description("Category's path"), v.metadata({ examples: [''] })),
  subcategories: v.pipe(v.array(CategorySchema), v.description('List of sub categories')),
})

export type CategoriesTree = v.InferOutput<typeof CategoriesTreeSchema>

export const ChangeRequestSchema = v.pipe(
  v.partial(
    v.object({
      acceptable: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      changes: v.partial(
        v.object({
          rules: v.array(
            v.partial(
              v.object({ action: v.pipe(v.string(), v.metadata({ examples: ['modify Rule'] })) }),
            ),
          ),
        }),
      ),
      'created by': v.pipe(v.string(), v.metadata({ examples: ['Matthieu C.'] })),
      description: v.string(),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [42] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['Remove unused security policy'] })),
      status: v.picklist([
        'Deployed',
        'Pending deployment',
        'Cancelled',
        'Pending validation',
        'Open',
      ]),
    }),
  ),
  v.description('Content of the change request'),
)

export type ChangeRequest = v.InferOutput<typeof ChangeRequestSchema>

export const CheckSchema = v.object({
  msg: v.pipe(
    v.string(),
    v.description('Message about the check'),
    v.metadata({ examples: ['Only 2GB of RAM left'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Name of the check'),
    v.metadata({ examples: ['RAM available'] }),
  ),
  status: v.pipe(
    v.picklist(['Critical', 'Warning', 'Ok']),
    v.description('The severity status of the check'),
  ),
})

export type Check = v.InferOutput<typeof CheckSchema>

export const CveCheckSchema = v.partial(
  v.object({
    cveId: v.pipe(v.string(), v.description('CVE id'), v.metadata({ examples: ['CVE-2019-5953'] })),
    nodes: v.pipe(
      v.array(v.pipe(v.string(), v.description('Node id'))),
      v.description('Id of Nodes affected by this CVE'),
    ),
    packages: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Name of the package affected'),
                v.metadata({ examples: ['libssh2-1'] }),
              ),
              version: v.pipe(
                v.string(),
                v.description('Version of the package affected'),
                v.metadata({ examples: ['1.7.0-1'] }),
              ),
            }),
          ),
          v.description('Packages affected by this CVE'),
        ),
      ),
      v.description('packages affected by this CVE'),
    ),
  }),
)

export type CveCheck = v.InferOutput<typeof CveCheckSchema>

export const CveDetailsSchema = v.partial(
  v.object({
    cvssv2: v.pipe(
      v.partial(
        v.object({
          baseScore: v.pipe(v.pipe(v.number(), v.integer()), v.description('CVSS V2 base score')),
          vector: v.pipe(v.string(), v.description('CVSS V2 vector')),
        }),
      ),
      v.description('CVSS V2 of the CVE'),
    ),
    cvssv3: v.pipe(
      v.partial(
        v.object({
          baseScore: v.pipe(
            v.number(),
            v.description('CVSS V3 base score'),
            v.metadata({ examples: [9.8] }),
          ),
          baseSeverity: v.pipe(
            v.picklist(['critical', 'high', 'medium', 'low', 'none']),
            v.description('CVSS V3 Severity'),
          ),
          vector: v.pipe(
            v.string(),
            v.description('CVSS V3 vector'),
            v.metadata({ examples: ['CVSS:3.0/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H'] }),
          ),
        }),
      ),
      v.description('CVSS V3 of the CVE'),
    ),
    cweIds: v.pipe(
      v.array(
        v.pipe(v.string(), v.description('id of a CWE'), v.metadata({ examples: ['CWE-119'] })),
      ),
      v.description('List of CWE (Common Weakness Enumeration) of the CVE'),
    ),
    description: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('CVE Description'),
      v.metadata({
        examples: [
          'Buffer overflow in GNU Wget 1.20.1 and earlier allows remote attackers to cause a denial-of-service (DoS) or may execute an arbitrary code via unspecified vectors.',
        ],
      }),
    ),
    id: v.pipe(v.string(), v.description('CVE id'), v.metadata({ examples: ['CVE-2019-5953'] })),
    lastModifiedDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('last Date the CVE was modified'),
      v.metadata({ examples: ['2019-07-03 01:15:00+02'] }),
    ),
    publishedDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Date the CVE was published'),
      v.metadata({ examples: ['2019-05-17 18:29:00+02'] }),
    ),
  }),
)

export type CveDetails = v.InferOutput<typeof CveDetailsSchema>

export const DatasourceSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('Description of the goal of the data source to create.'),
      v.metadata({ examples: ['Synchronize example data from the CMDB'] }),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('Enable or disable data source.'),
      v.metadata({ examples: [true] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('Unique identifier of the data source to create.'),
      v.metadata({ examples: ['test-data-source'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The human readable name of the data source to create.'),
      v.metadata({ examples: ['Test data source'] }),
    ),
    runParameters: v.pipe(
      v.partial(
        v.object({
          onGeneration: v.pipe(
            v.boolean(),
            v.description('Trigger a fetch at the beginning of a policy generation'),
            v.metadata({ examples: [true] }),
          ),
          onNewNode: v.pipe(
            v.boolean(),
            v.description('Trigger a fetch when a new node is accepted, for that node'),
            v.metadata({ examples: [true] }),
          ),
          schedule: v.pipe(
            v.partial(
              v.object({
                type: v.pipe(
                  v.picklist(['scheduled', 'notscheduled']),
                  v.description(
                    '`scheduled` enables periodic update, `notscheduled` disables them',
                  ),
                  v.metadata({ examples: ['scheduled'] }),
                ),
              }),
            ),
            v.description('Configure if data source should be fetch periodically'),
          ),
        }),
      ),
      v.description(
        'Parameters to configure when the data source is fetched to update node properties.',
      ),
    ),
    type: v.pipe(
      v.partial(
        v.object({
          name: v.pipe(
            v.literal('HTTP'),
            v.description('Data source type name'),
            v.metadata({ examples: ['HTTP'] }),
          ),
          parameters: v.pipe(
            v.partial(
              v.object({
                checkSsl: v.pipe(
                  v.boolean(),
                  v.description(
                    'Check SSL certificate validity for https. Must be set to false for self-signed certificate',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                headers: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        name: v.pipe(
                          v.string(),
                          v.description('Name of the header'),
                          v.metadata({ examples: ['X-API-Key'] }),
                        ),
                        value: v.pipe(
                          v.string(),
                          v.description('Value of the header'),
                          v.metadata({ examples: ['05ce8e3d9df6'] }),
                        ),
                      }),
                    ),
                  ),
                  v.description(
                    'Represent HTTP headers for the query. Rudder expansion available.',
                  ),
                ),
                path: v.pipe(
                  v.string(),
                  v.description(
                    'JSON path (as defined in [the specification](https://github.com/jayway/JsonPath/), without the leading `$.`) to find the interesting sub-json or string/number/boolean value in the answer. Let empty to use the whole answer as value.',
                  ),
                ),
                requestMethod: v.pipe(
                  v.picklist(['GET', 'POST']),
                  v.description('HTTP method to use to contact the URL.'),
                  v.metadata({ examples: ['GET'] }),
                ),
                requestMode: v.pipe(
                  v.partial(
                    v.object({
                      name: v.pipe(
                        v.literal('byNode'),
                        v.description('Node by node strategy'),
                        v.metadata({ examples: ['byNode'] }),
                      ),
                    }),
                  ),
                  v.description('Configure the strategy used to query the HTTP data source.'),
                ),
                requestTimeout: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Timeout in seconds for each HTTP request'),
                  v.metadata({ examples: [10] }),
                ),
                url: v.pipe(
                  v.string(),
                  v.description('URL to contact. Rudder expansion available.'),
                  v.metadata({ examples: ['http://jsonplaceholder.typicode.com/users/1'] }),
                ),
              }),
            ),
            v.description(
              'You can use Rudder variable expansion (`${rudder.node`, `${node.properties...}`)',
            ),
          ),
        }),
      ),
      v.description('Define and configure data source type.'),
    ),
    updateTimeout: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Duration in seconds before aborting data source update. The main goal is to prevent never ending requests. If a periodicity if configured, you should set that timeout at a lower value.',
      ),
      v.metadata({ examples: [30] }),
    ),
  }),
)

export type Datasource = v.InferOutput<typeof DatasourceSchema>

export const DirectiveSchema = v.partial(
  v.object({
    displayName: v.pipe(
      v.string(),
      v.description('Human readable name of the directive'),
      v.metadata({ examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] }),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('Is the directive enabled'),
      v.metadata({ examples: [true] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Directive id'),
      v.metadata({ examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] }),
    ),
    longDescription: v.pipe(
      v.string(),
      v.description('Description of the technique (rendered as markdown)'),
      v.metadata({
        examples: ['# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)'],
      }),
    ),
    parameters: v.pipe(
      v.object({}),
      v.description('Directive parameters (depends on the source technique)'),
      v.metadata({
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
                      var: { name: 'FILE_AND_FOLDER_MANAGEMENT_SOURCE', value: '/vagrant/node.sh' },
                    },
                    { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_SYMLINK_ENFORCE', value: 'false' } },
                  ],
                },
              },
            ],
          },
        ],
      }),
    ),
    policyMode: v.pipe(
      v.picklist(['enforce', 'audit']),
      v.description('Policy mode of the directive'),
      v.metadata({ examples: ['audit'] }),
    ),
    priority: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)),
      v.description('Directive priority. `0` has highest priority.'),
      v.metadata({ examples: [5] }),
    ),
    shortDescription: v.pipe(
      v.string(),
      v.description('One line directive description'),
      v.metadata({ examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] }),
    ),
    system: v.pipe(
      v.boolean(),
      v.description('If true it is an internal Rudder directive'),
      v.metadata({ examples: [false] }),
    ),
    tags: v.array(
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Value of the `name` key'),
              v.metadata({ examples: ['value'] }),
            ),
          }),
        ),
        v.metadata({ examples: [{ customer: 'MyCompany' }] }),
      ),
    ),
    techniqueName: v.pipe(
      v.string(),
      v.description('Directive id'),
      v.metadata({ examples: ['userManagement'] }),
    ),
    techniqueVersion: v.pipe(
      v.string(),
      v.description('Directive id'),
      v.metadata({ examples: ['8.0'] }),
    ),
  }),
)

export type Directive = v.InferOutput<typeof DirectiveSchema>

export const DirectiveNewSchema = v.partial(
  v.object({
    displayName: v.pipe(
      v.string(),
      v.description('Human readable name of the directive'),
      v.metadata({ examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] }),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('Is the directive enabled'),
      v.metadata({ examples: [true] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Directive id'),
      v.metadata({ examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] }),
    ),
    longDescription: v.pipe(
      v.string(),
      v.description('Description of the technique (rendered as markdown)'),
      v.metadata({
        examples: ['# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)'],
      }),
    ),
    parameters: v.pipe(
      v.object({}),
      v.description('Directive parameters (depends on the source technique)'),
      v.metadata({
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
                      var: { name: 'FILE_AND_FOLDER_MANAGEMENT_SOURCE', value: '/vagrant/node.sh' },
                    },
                    { var: { name: 'FILE_AND_FOLDER_MANAGEMENT_SYMLINK_ENFORCE', value: 'false' } },
                  ],
                },
              },
            ],
          },
        ],
      }),
    ),
    priority: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)),
      v.description('Directive priority. `0` has highest priority.'),
      v.metadata({ examples: [5] }),
    ),
    shortDescription: v.pipe(
      v.string(),
      v.description('One line directive description'),
      v.metadata({ examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] }),
    ),
    source: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The id of the directive the clone will be based onto. If this parameter if provided,  the new directive will be a clone of this source. Other value will override values from the source.',
      ),
      v.metadata({ examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'] }),
    ),
    system: v.pipe(
      v.boolean(),
      v.description('If true it is an internal Rudder directive'),
      v.metadata({ examples: [false] }),
    ),
    tags: v.array(
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Value of the `name` key'),
              v.metadata({ examples: ['value'] }),
            ),
          }),
        ),
        v.metadata({ examples: [{ customer: 'MyCompany' }] }),
      ),
    ),
    techniqueName: v.pipe(
      v.string(),
      v.description('Directive id'),
      v.metadata({ examples: ['userManagement'] }),
    ),
    techniqueVersion: v.pipe(
      v.string(),
      v.description('Directive id'),
      v.metadata({ examples: ['8.0'] }),
    ),
  }),
)

export type DirectiveNew = v.InferOutput<typeof DirectiveNewSchema>

export const TechniqueMethodCallSchema = v.partial(
  v.object({
    component: v.pipe(
      v.string(),
      v.description(
        'Component is used in reporting to identify this method call. You can see it as a name',
      ),
      v.metadata({ examples: ['Install apache2'] }),
    ),
    condition: v.pipe(
      v.string(),
      v.description('Condition to run this method.'),
      v.metadata({ examples: ['linux.package_present_vim_repaired'] }),
    ),
    disableReporting: v.pipe(
      v.boolean(),
      v.description('Should the reporting of this method be disabled'),
      v.metadata({ examples: [true] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('Method call id'),
      v.metadata({ examples: ['6a8de98f-7829-4c1b-b4e7-b9387f27f279'] }),
    ),
    method: v.pipe(
      v.string(),
      v.description('Id of the method called'),
      v.metadata({ examples: ['package_present'] }),
    ),
    parameters: v.pipe(
      v.array(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Parameter name'),
              v.metadata({ examples: ['package'] }),
            ),
            value: v.pipe(
              v.string(),
              v.description('Parameter value'),
              v.metadata({ examples: ['apache2'] }),
            ),
          }),
        ),
      ),
      v.description('Parameters for this method call'),
    ),
  }),
)

export type TechniqueMethodCall = v.InferOutput<typeof TechniqueMethodCallSchema>

type TechniqueBlockType = {
  calls?: (v.InferOutput<typeof TechniqueMethodCallSchema> | TechniqueBlockType)[] | undefined
  component?: string | undefined
  condition?: string | undefined
  id?: string | undefined
  reportingLogic?: { type?: string | undefined; value?: string | undefined } | undefined
}

export const TechniqueBlockSchema: v.GenericSchema<TechniqueBlockType> = v.partial(
  v.object({
    calls: v.pipe(
      v.array(v.union([TechniqueMethodCallSchema, v.lazy(() => TechniqueBlockSchema)])),
      v.description('Method and blocks contained by this block'),
      v.metadata({ examples: [[]] }),
    ),
    component: v.pipe(
      v.string(),
      v.description(
        'Component is used in reporting to identify this method call. You can see it as a name',
      ),
      v.metadata({ examples: ['Install my app'] }),
    ),
    condition: v.pipe(
      v.string(),
      v.description('Condition to run this method.'),
      v.metadata({ examples: ['linux.package_present_vim_repaired'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('Method call id'),
      v.metadata({ examples: ['6a8de98f-7829-4c1b-b4e7-b9387f27f279'] }),
    ),
    reportingLogic: v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description('kind of reporting logic'),
          v.metadata({ examples: ['worst'] }),
        ),
        value: v.pipe(
          v.string(),
          v.description('reporting value used for some reporting logic (ie focus)'),
          v.metadata({ examples: ['id/name of a component'] }),
        ),
      }),
    ),
  }),
)

export type TechniqueBlock = v.InferOutput<typeof TechniqueBlockSchema>

export const TechniqueParameterSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('description of this parameter'),
      v.metadata({ examples: ['Name of a package to install'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('parameter id'),
      v.metadata({ examples: ['6a8de98f-7829-4c1b-b4e7-b9387f27f279'] }),
    ),
    mayBeEmpty: v.pipe(
      v.boolean(),
      v.description('May the value given when creating a directive be empty'),
      v.metadata({ examples: [true] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Parameter name'),
      v.metadata({ examples: ['Package to install'] }),
    ),
  }),
)

export type TechniqueParameter = v.InferOutput<typeof TechniqueParameterSchema>

export const TechniqueResourceSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('resource name. this is the relative path to the resource'),
      v.metadata({ examples: ['conf/my/app/new'] }),
    ),
    state: v.pipe(
      v.string(),
      v.description(
        'State of the resource file. it can be a value between new, modified, deleted, untouched',
      ),
      v.metadata({ examples: ['modified'] }),
    ),
  }),
)

export type TechniqueResource = v.InferOutput<typeof TechniqueResourceSchema>

export const EditorTechniqueSchema = v.partial(
  v.object({
    calls: v.pipe(
      v.array(v.union([TechniqueMethodCallSchema, TechniqueBlockSchema])),
      v.description('Method and blocks contained by this technique'),
    ),
    category: v.pipe(
      v.string(),
      v.description('category of this technique'),
      v.metadata({ examples: ['user_techniques'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('description of this technique'),
      v.metadata({ examples: ['This techniques apply generic security policies'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('Technique id'),
      v.metadata({ examples: ['security-policy'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Technique name'),
      v.metadata({ examples: ['Security Policy'] }),
    ),
    parameters: v.pipe(
      v.array(TechniqueParameterSchema),
      v.description('Parameters for this technique'),
    ),
    resources: v.pipe(
      v.array(TechniqueResourceSchema),
      v.description('Resources for this technique'),
    ),
    source: v.pipe(
      v.string(),
      v.description('Source of the technique, always editor here'),
      v.metadata({ examples: ['editor'] }),
    ),
    version: v.pipe(
      v.string(),
      v.description('version of this technique'),
      v.metadata({ examples: ['1.0'] }),
    ),
  }),
)

export type EditorTechnique = v.InferOutput<typeof EditorTechniqueSchema>

export const GroupSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Group description'),
      v.metadata({ examples: ['Documentation for the group'] }),
    ),
  ),
  displayName: v.optional(
    v.pipe(
      v.string(),
      v.description('Name of the group'),
      v.metadata({ examples: ['Ubuntu 18.04 nodes'] }),
    ),
  ),
  dynamic: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Should the group be dynamically refreshed (if not, it is a static group)'),
  ),
  enabled: v.pipe(v.optional(v.boolean(), true), v.description('Enable or disable the group')),
  groupClass: v.optional(
    v.array(
      v.pipe(
        v.string(),
        v.description(
          'Conditions defined on nodes in the groups. There is one based on the group id, and one based on the group name.',
        ),
        v.metadata({ examples: ['group_ubuntu'] }),
      ),
    ),
  ),
  id: v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      '{autogenerated}',
    ),
    v.description('Group id'),
    v.metadata({ examples: ['32d013f7-b6d8-46c8-99d3-016307fa66c0'] }),
  ),
  nodeIds: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description('Node in the group'),
          v.metadata({ examples: ['109142a2-40eb-4e6d-84b4-7ebe3670474c'] }),
        ),
      ),
      v.description('List of nodes in the group'),
    ),
  ),
  properties: v.optional(
    v.pipe(
      v.array(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Property name'),
            v.metadata({ examples: ['os'] }),
          ),
          value: v.pipe(
            v.any(),
            v.description('Property value (can be a string or JSON object)'),
            v.metadata({ examples: ['debian10'] }),
          ),
        }),
      ),
      v.description('Group properties'),
    ),
  ),
  query: v.optional(
    v.pipe(
      v.object({
        composition: v.pipe(
          v.optional(v.picklist(['and', 'or']), 'and'),
          v.description('Boolean operator to use between each  `where` criteria.'),
          v.metadata({ examples: ['and'] }),
        ),
        select: v.pipe(
          v.optional(v.string(), 'node'),
          v.description(
            'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
          ),
        ),
        where: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  attribute: v.pipe(
                    v.string(),
                    v.description('Attribute to compare'),
                    v.metadata({ examples: ['OS'] }),
                  ),
                  comparator: v.pipe(
                    v.string(),
                    v.description('Comparator to use'),
                    v.metadata({ examples: ['eq'] }),
                  ),
                  objectType: v.pipe(
                    v.string(),
                    v.description('Type of the object'),
                    v.metadata({ examples: ['node'] }),
                  ),
                  value: v.pipe(
                    v.string(),
                    v.description('Value to compare against'),
                    v.metadata({ examples: ['Linux'] }),
                  ),
                }),
              ),
            ),
            v.description('List of criteria'),
          ),
        ),
      }),
      v.description('The criteria defining the group'),
    ),
  ),
})

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupCategorySchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Group category description'),
      v.metadata({ examples: ['Nodes by hardware provider'] }),
    ),
  ),
  id: v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      '{autogenerated}',
    ),
    v.description('Group category id, only provide it when needed.'),
    v.metadata({ examples: ['32d013f7-b6d8-46c8-99d3-016307fa66c0'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Name of the group category'),
    v.metadata({ examples: ['Hardware groups'] }),
  ),
  parent: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The parent category of the groups'),
    v.metadata({ examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'] }),
  ),
})

export type GroupCategory = v.InferOutput<typeof GroupCategorySchema>

export const GroupCategoryUpdateSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Group category description'),
      v.metadata({ examples: ['Nodes by hardware provider'] }),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description('Name of the group category'),
    v.metadata({ examples: ['Hardware groups'] }),
  ),
  parent: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The parent category of the groups'),
    v.metadata({ examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'] }),
  ),
})

export type GroupCategoryUpdate = v.InferOutput<typeof GroupCategoryUpdateSchema>

export const GroupNewSchema = v.object({
  category: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description("Id of the new group's category"),
    v.metadata({ examples: ['e17ecf6a-a9f2-44de-a97c-116d24d30ff4'] }),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Group description'),
      v.metadata({ examples: ['Documentation for the group'] }),
    ),
  ),
  displayName: v.pipe(
    v.string(),
    v.description('Name of the group'),
    v.metadata({ examples: ['Ubuntu 18.04 nodes'] }),
  ),
  dynamic: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Should the group be dynamically refreshed (if not, it is a static group)'),
  ),
  enabled: v.pipe(v.optional(v.boolean(), true), v.description('Enable or disable the group')),
  id: v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      '{autogenerated}',
    ),
    v.description('Group id, only provide it when needed.'),
    v.metadata({ examples: ['32d013f7-b6d8-46c8-99d3-016307fa66c0'] }),
  ),
  properties: v.optional(
    v.pipe(
      v.array(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Property name'),
            v.metadata({ examples: ['os'] }),
          ),
          value: v.pipe(
            v.any(),
            v.description('Property value (can be a string or JSON object)'),
            v.metadata({ examples: ['debian10'] }),
          ),
        }),
      ),
      v.description('Group properties'),
    ),
  ),
  query: v.optional(
    v.pipe(
      v.object({
        composition: v.pipe(
          v.optional(v.picklist(['and', 'or']), 'and'),
          v.description('Boolean operator to use between each  `where` criteria.'),
          v.metadata({ examples: ['and'] }),
        ),
        select: v.pipe(
          v.optional(v.string(), 'node'),
          v.description(
            'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
          ),
        ),
        where: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  attribute: v.pipe(
                    v.string(),
                    v.description('Attribute to compare'),
                    v.metadata({ examples: ['OS'] }),
                  ),
                  comparator: v.pipe(
                    v.string(),
                    v.description('Comparator to use'),
                    v.metadata({ examples: ['eq'] }),
                  ),
                  objectType: v.pipe(
                    v.string(),
                    v.description('Type of the object'),
                    v.metadata({ examples: ['node'] }),
                  ),
                  value: v.pipe(
                    v.string(),
                    v.description('Value to compare against'),
                    v.metadata({ examples: ['Linux'] }),
                  ),
                }),
              ),
            ),
            v.description('List of criteria'),
          ),
        ),
      }),
      v.description('The criteria defining the group. If not provided, the group will be empty.'),
    ),
  ),
  source: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The id of the group the clone will be based onto. If this parameter if provided,  the new group will be a clone of this source. Other value will override values from the source.',
      ),
      v.metadata({ examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'] }),
    ),
  ),
})

export type GroupNew = v.InferOutput<typeof GroupNewSchema>

export const GroupUpdateSchema = v.object({
  category: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description("Id of the new group's category"),
      v.metadata({ examples: ['e17ecf6a-a9f2-44de-a97c-116d24d30ff4'] }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Group description'),
      v.metadata({ examples: ['Documentation for the group'] }),
    ),
  ),
  displayName: v.optional(
    v.pipe(
      v.string(),
      v.description('Name of the group'),
      v.metadata({ examples: ['Ubuntu 18.04 nodes'] }),
    ),
  ),
  dynamic: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Should the group be dynamically refreshed (if not, it is a static group)'),
  ),
  enabled: v.pipe(v.optional(v.boolean(), true), v.description('Enable or disable the group')),
  query: v.optional(
    v.pipe(
      v.object({
        composition: v.pipe(
          v.optional(v.picklist(['and', 'or']), 'and'),
          v.description('Boolean operator to use between each  `where` criteria.'),
          v.metadata({ examples: ['and'] }),
        ),
        select: v.pipe(
          v.optional(v.string(), 'node'),
          v.description(
            'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
          ),
        ),
        where: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  attribute: v.pipe(
                    v.string(),
                    v.description('Attribute to compare'),
                    v.metadata({ examples: ['OS'] }),
                  ),
                  comparator: v.pipe(
                    v.string(),
                    v.description('Comparator to use'),
                    v.metadata({ examples: ['eq'] }),
                  ),
                  objectType: v.pipe(
                    v.string(),
                    v.description('Type of the object'),
                    v.metadata({ examples: ['node'] }),
                  ),
                  value: v.pipe(
                    v.string(),
                    v.description('Value to compare against'),
                    v.metadata({ examples: ['Linux'] }),
                  ),
                }),
              ),
            ),
            v.description('List of criteria'),
          ),
        ),
      }),
      v.description('The criteria defining the group. If not provided, the group will be empty.'),
    ),
  ),
})

export type GroupUpdate = v.InferOutput<typeof GroupUpdateSchema>

export const MethodParameterSchema = v.object({
  constraints: v.object({
    allow_empty_string: v.pipe(
      v.boolean(),
      v.description('can this parameter be empty ?'),
      v.metadata({ examples: [false] }),
    ),
    allow_whitespace_string: v.pipe(
      v.boolean(),
      v.description(
        'can this parameter allow trailling/ending spaces, or even a full whitespace string ?',
      ),
      v.metadata({ examples: [true] }),
    ),
    max_length: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('maximum size of a parameter'),
      v.metadata({ examples: [250] }),
    ),
    min_length: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('minimal size of a parameter'),
      v.metadata({ examples: [5] }),
    ),
    not_regex: v.pipe(
      v.string(),
      v.description('a regexp to invalidate this parameter'),
      v.metadata({ examples: ['^c.*'] }),
    ),
    regex: v.pipe(
      v.string(),
      v.description('a regex to validate this parameter'),
      v.metadata({ examples: ['.*'] }),
    ),
    select: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['!='] }))),
      v.description('List of items authorized for this parameter'),
    ),
  }),
  description: v.pipe(
    v.string(),
    v.description('description of this parameter'),
    v.metadata({ examples: ['Name of a package to install'] }),
  ),
  name: v.pipe(v.string(), v.description('Parameter name'), v.metadata({ examples: ['package'] })),
  typ: v.pipe(
    v.string(),
    v.description(
      'Type of the parameter, probably just a string for now, but can be a dsc "HereString"',
    ),
    v.metadata({ examples: ['test'] }),
  ),
})

export type MethodParameter = v.InferOutput<typeof MethodParameterSchema>

export const MethodsSchema = v.pipe(
  v.object({
    agents: v.pipe(
      v.array(
        v.pipe(v.string(), v.description('name of an agent'), v.metadata({ examples: ['dsc'] })),
      ),
      v.description('List of agents compatible with this method'),
    ),
    category: v.pipe(
      v.string(),
      v.description('category of this technique'),
      v.metadata({ examples: ['user_techniques'] }),
    ),
    condition: v.pipe(
      v.partial(
        v.object({
          parameter: v.pipe(
            v.string(),
            v.description('id of the parameter used to generate condition'),
            v.metadata({ examples: ['package'] }),
          ),
          prefix: v.pipe(
            v.string(),
            v.description('Prefix used to generate condition'),
            v.metadata({ examples: ['package_present'] }),
          ),
        }),
      ),
      v.description('condition generated by this method'),
    ),
    deprecated: v.pipe(
      v.partial(
        v.object({
          info: v.pipe(
            v.string(),
            v.description('Information notice about the deprecation, especially how to replace it'),
            v.metadata({ examples: ['titi'] }),
          ),
          replacedBy: v.pipe(
            v.string(),
            v.description('Id of the method replacing this method'),
            v.metadata({ examples: ['tutu'] }),
          ),
        }),
      ),
      v.description('Is this method deprecated ?'),
    ),
    desc: v.pipe(
      v.string(),
      v.description('description of this method'),
      v.metadata({ examples: ['Enforce the presence of a package'] }),
    ),
    documentation: v.pipe(
      v.string(),
      v.description('full documentation of this method'),
      v.metadata({ examples: ['toto'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('method id'),
      v.metadata({ examples: ['package_present'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('method name'),
      v.metadata({ examples: ['Package present'] }),
    ),
    parameters: v.pipe(
      v.array(MethodParameterSchema),
      v.description('Parameters for this technique'),
    ),
    version: v.pipe(
      v.string(),
      v.description('version of this technique'),
      v.metadata({ examples: ['1.0'] }),
    ),
  }),
  v.description('List of available generic methods'),
)

export type Methods = v.InferOutput<typeof MethodsSchema>

export const OsSchema = v.object({
  fullName: v.pipe(
    v.string(),
    v.description('The long description name of the os'),
    v.metadata({ examples: ['Debian GNU/Linux 9 (stretch)'] }),
  ),
  name: v.pipe(
    v.picklist([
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
    ]),
    v.description('For Linux, a distribution, for Windows, the commercial name'),
  ),
  servicePack: v.optional(
    v.pipe(v.string(), v.description('a service pack informationnal string')),
  ),
  type: v.picklist(['linux', 'windows', 'solaris', 'aix', 'freebsd', 'unknown']),
  version: v.pipe(
    v.string(),
    v.description('A string representation of the version'),
    v.metadata({ examples: [9.5] }),
  ),
})

export type Os = v.InferOutput<typeof OsSchema>

export const TimezoneSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The standard name of the timezone'),
      v.metadata({ examples: ['CEST'] }),
    ),
    offset: v.pipe(
      v.string(),
      v.description('Timezone offset compared to UTC, in +/-HHMM format'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.description('Timezone information of the node.'),
)

export type Timezone = v.InferOutput<typeof TimezoneSchema>

export const NodeAddSchema = v.array(
  v.object({
    agentKey: v.optional(AgentKeySchema),
    hostname: v.pipe(
      v.string(),
      v.description('The fully qualified name of the node'),
      v.metadata({ examples: ['my.node.hostname.local'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The Rudder node unique identifier in /opt/rudder/etc/uuid.hive'),
      v.metadata({ examples: ['378740d3-c4a9-4474-8485-478e7e52db52'] }),
    ),
    ipAddresses: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['192.168.180.90'] }))),
      v.description('an array of IPs.'),
    ),
    machineType: v.pipe(
      v.picklist([
        'vmware',
        'physical',
        'vm',
        'solariszone',
        'qemu',
        'xen',
        'aixlpar',
        'hyperv',
        'bsdjail',
      ]),
      v.description('The kind of machine for the node (use vm for a generic VM)'),
    ),
    os: OsSchema,
    policyMode: v.optional(
      v.pipe(
        v.picklist(['enforce', 'audit']),
        v.description(
          'The policy mode for the node. Can only be specified when status=accepted. If not specified, the default (global) mode will be used',
        ),
      ),
    ),
    policyServerId: v.optional(
      v.pipe(
        v.string(),
        v.description('The policy server ID for that node. By default, "root"'),
        v.metadata({ examples: ['root'] }),
      ),
    ),
    properties: v.pipe(
      v.array(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Property name'),
            v.metadata({ examples: ['datacenter'] }),
          ),
          value: v.pipe(
            v.any(),
            v.description('Property value (can be a string or JSON object)'),
            v.metadata({ examples: ['AMS2'] }),
          ),
        }),
      ),
      v.description('Node properties (either set by user or filled by third party sources)'),
    ),
    state: v.optional(
      v.pipe(
        v.picklist(['enabled', 'ignored', 'empty-policies', 'initializing', 'preparing-eol']),
        v.description(
          'Node lifecycle state. Can only be specified when status=accepted. If not specified, enable is used',
        ),
      ),
    ),
    status: v.pipe(v.picklist(['accepted', 'pending']), v.description('Target status of the node')),
    timezone: v.optional(TimezoneSchema),
  }),
)

export type NodeAdd = v.InferOutput<typeof NodeAddSchema>

export const NodeFullSchema = v.object({
  accounts: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description('User present on the system'),
          v.metadata({ examples: ['root'] }),
        ),
      ),
      v.description('User accounts declared in the node'),
    ),
  ),
  architectureDescription: v.optional(
    v.pipe(
      v.string(),
      v.description('Information about CPU architecture (32/64 bits)'),
      v.metadata({ examples: ['x86_64'] }),
    ),
  ),
  bios: v.optional(
    v.pipe(
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.description('System provided description of the BIOS (long name)'),
            v.metadata({ examples: ['FIXME'] }),
          ),
          editor: v.pipe(
            v.string(),
            v.description('BIOS editor'),
            v.metadata({ examples: ['innotek GmbH'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('BIOS name'),
            v.metadata({ examples: ['VirtualBox'] }),
          ),
          quantity: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of BIOS on the machine'),
            v.metadata({ examples: [1] }),
          ),
          releaseDate: v.pipe(
            v.string(),
            v.description('Release date of the BIOS'),
            v.metadata({ examples: ['2006-12-01 00:00:00+0000'] }),
          ),
          version: v.pipe(
            v.string(),
            v.description('BIOS version'),
            v.metadata({ examples: ['1.2.3'] }),
          ),
        }),
      ),
      v.description('BIOS information'),
    ),
  ),
  controllers: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            description: v.pipe(
              v.string(),
              v.description('System provided description of the controller'),
            ),
            manufacturer: v.pipe(v.string(), v.description('Controller manufacturer')),
            name: v.pipe(v.string(), v.description('Controller name')),
            quantity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Quantity of that controller'),
              v.metadata({ examples: [1] }),
            ),
            type: v.pipe(v.string(), v.description('Controller type')),
          }),
        ),
      ),
      v.description('Physical controller information'),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('A human intended description of the node (not used)'),
      v.metadata({ examples: [''] }),
    ),
  ),
  environmentVariables: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Environment variable name'),
              v.metadata({ examples: ['LANG'] }),
            ),
            value: v.pipe(
              v.string(),
              v.description('Environment variable value'),
              v.metadata({ examples: ['en_US.UTF-8'] }),
            ),
          }),
        ),
      ),
      v.description('Environment variables defined on the node in the context of the agent'),
    ),
  ),
  fileSystems: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            description: v.pipe(v.string(), v.description('Description of the file system')),
            fileCount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of files'),
              v.metadata({ examples: [1456] }),
            ),
            freeSpace: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Free space remaining'),
              v.metadata({ examples: [3487] }),
            ),
            mountPoint: v.pipe(
              v.string(),
              v.description('Mount point'),
              v.metadata({ examples: ['/srv'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('Type of file system (`ext4`, `swap`, etc.)'),
              v.metadata({ examples: ['ext4'] }),
            ),
            totalSpace: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Total space'),
              v.metadata({ examples: [208869] }),
            ),
          }),
        ),
      ),
      v.description('File system declared on the node'),
    ),
  ),
  hostname: v.pipe(
    v.string(),
    v.description('Fully qualified name of the node'),
    v.metadata({ examples: ['node1.example.com'] }),
  ),
  id: v.pipe(
    v.string(),
    v.description('Unique id of the node'),
    v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  ),
  ipAddresses: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.description('IP of the node'),
        v.metadata({ examples: ['192.168.23.45'] }),
      ),
    ),
    v.description('IP addresses of the node (IPv4 and IPv6)'),
  ),
  lastInventoryDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'Date and time of the latest generated inventory, if one is available (node time). Up to API v11, format was: "YYYY-MM-dd HH:mm"',
      ),
      v.metadata({ examples: ['2020-02-29T10:11:32Z'] }),
    ),
  ),
  lastRunDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'Date and time of the latest run, if one is available (node time). Up to API v11, format was: "YYYY-MM-dd HH:mm"',
      ),
      v.metadata({ examples: ['2020-02-29T14:48:28Z'] }),
    ),
  ),
  machine: v.optional(
    v.pipe(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('Rudder unique identifier for the machine')),
          manufacturer: v.pipe(
            v.string(),
            v.description('Information about machine manufacturer'),
            v.metadata({ examples: ['innotek GmbH'] }),
          ),
          provider: v.pipe(
            v.string(),
            v.description('In the case of VM, the VM technology'),
            v.metadata({ examples: ['vbox'] }),
          ),
          serialNumber: v.pipe(
            v.string(),
            v.description('If available, a unique identifier provided by the machine'),
            v.metadata({ examples: ['ece12459-2b90-49c9-ab1e-72e38f797421'] }),
          ),
          type: v.pipe(
            v.picklist(['Physical', 'Virtual']),
            v.description('Type of the machine'),
            v.metadata({ examples: ['Virtual'] }),
          ),
        }),
      ),
      v.description('Information about the underlying machine'),
    ),
  ),
  managementTechnology: v.pipe(
    v.array(
      v.pipe(
        v.looseObject({
          capabilities: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description(
                    'Special capacities of the agent, like parsing xml or yaml, support of advanced acl, etc.',
                  ),
                  v.metadata({ examples: ['xml'] }),
                ),
              ),
              v.description('List of agent capabilities'),
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description('Agent name'),
            v.metadata({ examples: ['Rudder'] }),
          ),
          nodeKind: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'kind of node for the management engine, like `root`, `relay`, `node`, `root-component`',
              ),
              v.metadata({ examples: ['node'] }),
            ),
          ),
          rootComponents: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('A role that node fulfills in management technology'),
                  v.metadata({ examples: ['rudder-db'] }),
                ),
              ),
              v.description('Roles fulfilled by the agent'),
            ),
          ),
          version: v.optional(
            v.pipe(
              v.string(),
              v.description('Agent version'),
              v.metadata({ examples: ['6.0.3.release-1.EL.7'] }),
            ),
          ),
        }),
        v.check((input) => ['value'].every((key) => key in input)),
      ),
    ),
    v.description('Management agents running on the node'),
  ),
  managementTechnologyDetails: v.optional(
    v.pipe(
      v.partial(
        v.object({
          cfengineKeys: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Certificate (or public key for <6.0 agents) used by the agent'),
                v.metadata({
                  examples: [
                    '-----BEGIN CERTIFICATE-----\\nMIIFqDCC[...]3tALNn\\n-----END CERTIFICATE-----',
                  ],
                }),
              ),
            ),
            v.description('Certificates used by the agent'),
          ),
          cfengineUser: v.pipe(
            v.string(),
            v.description('Local user account used by the agent'),
            v.metadata({ examples: ['root'] }),
          ),
        }),
      ),
      v.description('Additional information about management technology'),
    ),
  ),
  memories: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              capacity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Size of modules'),
                v.metadata({ examples: [2] }),
              ),
              caption: v.pipe(
                v.string(),
                v.description('Manufacturer provided information about the module'),
              ),
              description: v.pipe(v.string(), v.description('System provided description')),
              name: v.pipe(v.string(), v.description('Name of the memory slot or memory module')),
              quantity: v.pipe(
                v.string(),
                v.description('Number of modules in that slot'),
                v.metadata({ examples: [1] }),
              ),
              serialNumber: v.pipe(v.string(), v.description('Serial number of the module')),
              slotNumber: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Slot number'),
                v.metadata({ examples: [3] }),
              ),
              speed: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Memory speed (frequency)'),
                v.metadata({ examples: [1066] }),
              ),
              type: v.pipe(v.string(), v.description('Memory slot type')),
            }),
          ),
          v.description('Memory slots'),
        ),
      ),
      v.description('Memory slots'),
    ),
  ),
  networkInterfaces: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            dhcpServer: v.pipe(
              v.string(),
              v.description('DHCP server managing that network interface'),
              v.metadata({ examples: ['192.168.34.5'] }),
            ),
            ipAddresses: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('IP address'),
                  v.metadata({ examples: ['192.168.76.4'] }),
                ),
              ),
              v.description('IP addresses of the network interface'),
            ),
            macAddress: v.pipe(
              v.string(),
              v.description('MAC address of the network interface'),
              v.metadata({ examples: ['08:00:27:6f:5c:14'] }),
            ),
            mask: v.array(
              v.pipe(
                v.string(),
                v.description('Network interface mask'),
                v.metadata({ examples: ['255.255.255.0'] }),
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description('Interface name (for ex "eth0")'),
              v.metadata({ examples: ['eth0'] }),
            ),
            speed: v.pipe(
              v.string(),
              v.description('Information about synchronization speed'),
              v.metadata({ examples: ['1000'] }),
            ),
            status: v.pipe(
              v.string(),
              v.description('network interface status (enabled or not, up or down)'),
              v.metadata({ examples: ['Up'] }),
            ),
            type: v.pipe(
              v.string(),
              v.description('Information about the type of network interface'),
              v.metadata({ examples: ['ethernet'] }),
            ),
          }),
        ),
      ),
      v.description('Detailed information about registered network interfaces on the node'),
    ),
  ),
  os: v.optional(
    v.pipe(
      v.object({
        fullName: v.pipe(
          v.string(),
          v.description('Full operating system name'),
          v.metadata({ examples: ['CentOS Linux release 7.6.1810 (Core)'] }),
        ),
        kernelVersion: v.pipe(
          v.string(),
          v.description('Version of the OS kernel'),
          v.metadata({ examples: ['3.10.0-957.1.3.el7.x86_64'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Operating system name (distribution on Linux, etc.)'),
          v.metadata({ examples: ['Centos'] }),
        ),
        servicePack: v.optional(
          v.pipe(
            v.string(),
            v.description('If relevant, the service pack of the OS'),
            v.metadata({ examples: ['3'] }),
          ),
        ),
        type: v.pipe(
          v.picklist(['Windows', 'Linux', 'AIX', 'FreeBSD']),
          v.description('Family of the OS'),
          v.metadata({ examples: ['Linux'] }),
        ),
        version: v.pipe(
          v.string(),
          v.description('OS version'),
          v.metadata({ examples: ['7.6.1810'] }),
        ),
      }),
      v.description('Information about the operating system'),
    ),
  ),
  policyMode: v.optional(
    v.pipe(
      v.picklist(['enforce', 'audit', 'default']),
      v.description('Rudder policy mode for the node (`default` follows the global configuration)'),
      v.metadata({ examples: ['audit'] }),
    ),
  ),
  policyServerId: v.pipe(
    v.string(),
    v.description('Rudder policy server managing the node'),
    v.metadata({ examples: ['root'] }),
  ),
  ports: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            description: v.pipe(
              v.string(),
              v.description('System provided description of the port'),
            ),
            name: v.pipe(v.string(), v.description('Port name')),
            quantity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Quantity of similar ports'),
              v.metadata({ examples: [1] }),
            ),
            type: v.pipe(v.string(), v.description('Port type')),
          }),
        ),
      ),
      v.description('Physical port information objects'),
    ),
  ),
  processes: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              cpuUsage: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('CPU used by the process (at inventory time)'),
                v.metadata({ examples: [1] }),
              ),
              description: v.pipe(
                v.string(),
                v.description('System provided description about the process'),
              ),
              memory: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Memory allocated to the process (at inventory time)'),
                v.metadata({ examples: [0.4000000059604645] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('Process name'),
                v.metadata({ examples: ['/usr/sbin/httpd -DFOREGROUND'] }),
              ),
              pid: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('PID of the process'),
                v.metadata({ examples: [3576] }),
              ),
              started: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('Started date and time of the process'),
                v.metadata({ examples: ['2020-02-29 00:24'] }),
              ),
              tty: v.pipe(
                v.string(),
                v.description('TTY to which the process is'),
                v.metadata({ examples: ['?'] }),
              ),
              user: v.pipe(
                v.string(),
                v.description('User account who started the process'),
                v.metadata({ examples: ['apache'] }),
              ),
              virtualMemory: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Virtual memory allocated to the process (at inventory time)'),
                v.metadata({ examples: [4380] }),
              ),
            }),
          ),
          v.description('Process information'),
        ),
      ),
      v.description('Process running (at inventory time)'),
    ),
  ),
  processors: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            arch: v.pipe(
              v.string(),
              v.description('CPU architecture'),
              v.metadata({ examples: ['i386'] }),
            ),
            core: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of core for that CPU'),
              v.metadata({ examples: [1] }),
            ),
            cpuid: v.pipe(v.string(), v.description('Identifier of the CPU')),
            description: v.pipe(
              v.string(),
              v.description('System provided description of the CPU'),
            ),
            externalClock: v.pipe(v.string(), v.description('External clock used by the CPU')),
            familyName: v.pipe(v.string(), v.description('CPU family')),
            manufacturer: v.pipe(
              v.string(),
              v.description('CPU manufacturer'),
              v.metadata({ examples: ['Intel'] }),
            ),
            model: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('CPU model'),
              v.metadata({ examples: [158] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('CPU name'),
              v.metadata({ examples: ['Intel(R) Core(TM) i7-7700HQ CPU @ 2.80GHz'] }),
            ),
            quantity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of CPU with these features'),
              v.metadata({ examples: [1] }),
            ),
            speed: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Speed (frequency) of the CPU'),
              v.metadata({ examples: [2800] }),
            ),
            stepping: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Stepping or power management information'),
              v.metadata({ examples: [9] }),
            ),
            thread: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of thread by core for the CPU'),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
      ),
      v.description('CPU information'),
    ),
  ),
  properties: v.pipe(
    v.array(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Property name'),
          v.metadata({ examples: ['datacenter'] }),
        ),
        value: v.pipe(
          v.any(),
          v.description('Property value (can be a string or JSON object)'),
          v.metadata({ examples: ['AMS2'] }),
        ),
      }),
    ),
    v.description('Node properties (either set by user or filled by third party sources)'),
  ),
  ram: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Size of RAM in MB'))),
  slots: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            description: v.pipe(
              v.string(),
              v.description('System provided description of the slots'),
            ),
            name: v.pipe(v.string(), v.description('Slot name or identifier')),
            quantity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Quantity of similar slots'),
            ),
            status: v.pipe(v.string(), v.description('Slot status (used, powered, etc)')),
          }),
        ),
      ),
      v.description('Physical extension slot information'),
    ),
  ),
  software: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            description: v.pipe(
              v.string(),
              v.description('A description of the software'),
              v.metadata({ examples: ['A library for getting files from web servers'] }),
            ),
            editor: v.pipe(
              v.string(),
              v.description('Editor of the software'),
              v.metadata({ examples: ['CentOS'] }),
            ),
            license: v.pipe(
              v.partial(
                v.object({
                  description: v.pipe(v.string(), v.description('License description')),
                  expirationDate: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                    v.description('License expiration date'),
                  ),
                  name: v.pipe(v.string(), v.description('License name')),
                  oem: v.pipe(
                    v.string(),
                    v.description('Is this an OEM license (and information)'),
                  ),
                  productId: v.pipe(v.string(), v.description('License product identifier')),
                  productKey: v.pipe(v.string(), v.description('License key')),
                }),
              ),
              v.description('Information about the license'),
            ),
            name: v.pipe(
              v.string(),
              v.description('Name of the software (as reported by the node)'),
              v.metadata({ examples: ['libcurl'] }),
            ),
            releaseDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('Release date of the software'),
            ),
            version: v.pipe(
              v.string(),
              v.description('Version of the software'),
              v.metadata({ examples: ['7.29.0-54.el7_7.2'] }),
            ),
          }),
        ),
      ),
      v.description('Software installed on the node (can have thousands items)'),
    ),
  ),
  softwareUpdate: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            arch: v.pipe(v.string(), v.description('CPU architecture of the update')),
            description: v.pipe(
              v.string(),
              v.description('details about the content of the update, if available'),
            ),
            from: v.pipe(v.string(), v.description('tool that discovered that update')),
            ids: v.array(
              v.pipe(
                v.string(),
                v.description(
                  'Related identifiers, can be CVE number, vendor-specific advisory (RHSA, etc.)',
                ),
              ),
            ),
            kind: v.pipe(
              v.picklist(['none', 'security', 'defect', 'enhancement', 'other']),
              v.description('if available, kind of patch provided by that update, else none'),
            ),
            name: v.pipe(v.string(), v.description('name of software that can be updated')),
            severity: v.pipe(
              v.picklist(['critical', 'high', 'moderate', 'low', 'other']),
              v.description('if available, the severity of the update'),
            ),
            source: v.pipe(
              v.string(),
              v.description('information about the source providing that update'),
            ),
            version: v.pipe(v.string(), v.description('available version for software')),
          }),
        ),
      ),
      v.description('Software that can be updated on that machine'),
    ),
  ),
  sound: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            description: v.pipe(
              v.string(),
              v.description('System provided description of the sound card'),
            ),
            name: v.pipe(v.string(), v.description('Sound card name')),
            quantity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Quantity of similar sound cards'),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
      ),
      v.description('Sound card information'),
    ),
  ),
  status: v.pipe(
    v.picklist(['pending', 'accepted', 'deleted']),
    v.description('Status of the node'),
    v.metadata({ examples: ['accepted'] }),
  ),
  storage: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            description: v.pipe(
              v.string(),
              v.description('System provided information about the storage'),
            ),
            firmware: v.pipe(
              v.string(),
              v.description('Storage firmware information'),
              v.metadata({ examples: ['10'] }),
            ),
            manufacturer: v.pipe(v.string(), v.description('Storage manufacturer')),
            model: v.pipe(
              v.string(),
              v.description('Storage model'),
              v.metadata({ examples: ['VBOXHARDDISK'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('Storage name'),
              v.metadata({ examples: ['sda'] }),
            ),
            quantity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Quantity of similar storage'),
              v.metadata({ examples: [1] }),
            ),
            serialNumber: v.pipe(
              v.string(),
              v.description('Storage serial number'),
              v.metadata({ examples: ['000a1954'] }),
            ),
            size: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Storage size in MB'),
              v.metadata({ examples: [85899] }),
            ),
            type: v.pipe(
              v.string(),
              v.description('Storage type'),
              v.metadata({ examples: ['disk'] }),
            ),
          }),
        ),
      ),
      v.description('Storage (disks) information objects'),
    ),
  ),
  timezone: v.optional(
    v.pipe(
      v.looseObject({
        name: v.pipe(v.string(), v.description('Timezone name'), v.metadata({ examples: ['UTC'] })),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.description('Timezone offset to UTC'),
            v.metadata({ examples: ['+0000'] }),
          ),
        ),
      }),
      v.check((input) => ['value'].every((key) => key in input)),
    ),
  ),
  videos: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            chipset: v.pipe(v.string(), v.description('information about video card chipset')),
            description: v.pipe(
              v.string(),
              v.description('System provided description for that video card'),
            ),
            memory: v.pipe(v.string(), v.description('Quantity of memory for that video card')),
            name: v.pipe(v.string(), v.description('Video card name')),
            quantity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Quantity of similar video cards'),
              v.metadata({ examples: [1] }),
            ),
            resolution: v.pipe(
              v.string(),
              v.description('Resolution used by that video card at inventory time'),
            ),
          }),
        ),
      ),
      v.description('Video card information'),
    ),
  ),
  virtualMachines: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            description: v.pipe(
              v.string(),
              v.description('System provided description of the hosted virtual machine'),
            ),
            memory: v.pipe(
              v.string(),
              v.description('Memory allocated to the hosted virtual machine'),
            ),
            name: v.pipe(v.string(), v.description('Name of the hosted virtual machine')),
            owner: v.pipe(v.string(), v.description('Owner of the hosted virtual machine')),
            status: v.pipe(
              v.string(),
              v.description('Status (up, starting, etc) of the hosted virtual machine'),
            ),
            subsystem: v.pipe(
              v.string(),
              v.description('Technology of the hosted virtual machine'),
            ),
            type: v.pipe(v.string(), v.description('Type of the hosted virtual machine')),
            uuid: v.pipe(
              v.string(),
              v.description('Unique identifier of the hosted virtual machine'),
            ),
            vcpu: v.pipe(
              v.string(),
              v.description('Number of virtual CPU allocated to the hosted virtual machine'),
            ),
          }),
        ),
      ),
      v.description('Hosted virtual machine information'),
    ),
  ),
})

export type NodeFull = v.InferOutput<typeof NodeFullSchema>

export const NodeInheritedPropertiesSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Unique id of the node'),
    v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  ),
  properties: v.pipe(
    v.array(
      v.object({
        hierarchy: v.optional(
          v.pipe(
            v.array(
              v.object({
                id: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('in the case of a group, its identifier'),
                    v.metadata({ examples: ['9180b869-08a3-4173-9dd4-ab68f227e76c'] }),
                  ),
                ),
                kind: v.pipe(
                  v.picklist(['global', 'group']),
                  v.description("The kind of object from which the property's value is inherited"),
                  v.metadata({ examples: ['global'] }),
                ),
                name: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('in the case of a group, its name'),
                    v.metadata({ examples: ['all centos7'] }),
                  ),
                ),
                value: v.pipe(
                  v.string(),
                  v.description(
                    'a string representation of the value. If it was a json value, it will be escaped.',
                  ),
                  v.metadata({
                    examples: ['{"array":[1,2],"object":{"parent":"value"},"string":"parent"}'],
                  }),
                ),
              }),
            ),
            v.description(
              'A description of the inheritance hierarchy for that property, with most direct parent at head and oldest one at tail',
            ),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Property name'),
          v.metadata({ examples: ['datacenter'] }),
        ),
        origval: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'The original value (ie, before overriding and inheritance resolution) for that node',
            ),
            v.metadata({ examples: ['AMS2'] }),
          ),
        ),
        provider: v.optional(
          v.pipe(
            v.picklist(['inherited', 'overridden', 'plugin name like datasources']),
            v.description('Property provider (if the property is not a simple node property)'),
          ),
        ),
        value: v.pipe(
          v.any(),
          v.description(
            'Resolved (ie, with inheritance and overriding done) property value (can be a string or JSON object)',
          ),
          v.metadata({ examples: ['AMS2'] }),
        ),
      }),
    ),
    v.description('Node properties (either set by user or filled by third party sources)'),
  ),
})

export type NodeInheritedProperties = v.InferOutput<typeof NodeInheritedPropertiesSchema>

export const NodeSettingsSchema = v.partial(
  v.object({
    agentKey: AgentKeySchema,
    policyMode: v.pipe(
      v.picklist(['audit', 'enforce', 'default']),
      v.description(
        'In which mode the node will apply its configuration policy. Use `default` to use the global mode.',
      ),
      v.metadata({ examples: ['audit'] }),
    ),
    properties: v.array(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Property name'),
          v.metadata({ examples: ['datacenter'] }),
        ),
        value: v.pipe(
          v.any(),
          v.description('Property value (can be a string or JSON object)'),
          v.metadata({ examples: ['AMS2'] }),
        ),
      }),
    ),
    state: v.pipe(
      v.picklist(['enabled', 'ignored', 'empty-policies', 'initializing', 'preparing-eol']),
      v.description(
        'The node life cycle state. See [dedicated doc](https://docs.rudder.io/reference/current/usage/advanced_node_management.html#node-lifecycle) for more information.',
      ),
      v.metadata({ examples: ['enabled'] }),
    ),
  }),
)

export type NodeSettings = v.InferOutput<typeof NodeSettingsSchema>

export const ParameterSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Description of the parameter'),
      v.metadata({ examples: ['Default inform message put in footer of managed files by Rudder'] }),
    ),
  ),
  id: v.pipe(
    v.string(),
    v.description('Name of the parameter'),
    v.metadata({ examples: ['rudder_file_edit_footer'] }),
  ),
  overridable: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Is the global parameter overridable by node'),
      v.metadata({ examples: [false] }),
    ),
  ),
  value: v.optional(
    v.pipe(
      v.any(),
      v.description('Value of the parameter'),
      v.metadata({ examples: ['### End of file managed by Rudder ###'] }),
    ),
  ),
})

export type Parameter = v.InferOutput<typeof ParameterSchema>

export const RuleTargetSchema = v.pipe(
  v.picklist([
    'special:all',
    'special:all_exceptPolicyServers',
    'special:all_policyServers',
    'policyServer:${policyServerId}',
    'group:${nodeGroupId}',
  ]),
  v.description('Node and special groups targeted by that rule'),
  v.metadata({ examples: ['policyServer:root'] }),
)

export type RuleTarget = v.InferOutput<typeof RuleTargetSchema>

export const RuleTargetsSchema = v.pipe(
  v.array(
    v.pipe(
      v.object({
        exclude: v.pipe(
          v.partial(v.object({ or: v.array(RuleTargetSchema) })),
          v.description('list of groups to exclude from rule application'),
        ),
        include: v.pipe(
          v.partial(v.object({ or: v.array(RuleTargetSchema) })),
          v.description('list of groups to include in rule application'),
        ),
      }),
      v.metadata({
        examples: [
          {
            exclude: { or: ['policyServer:root', 'group:cd377524-808b-4b42-8724-6ef308efeac7'] },
            include: { or: ['special:all'] },
          },
        ],
      }),
    ),
  ),
  v.description('Node and special groups targeted by that rule'),
)

export type RuleTargets = v.InferOutput<typeof RuleTargetsSchema>

export const RuleSchema = v.partial(
  v.object({
    directives: v.pipe(
      v.array(v.pipe(v.string(), v.description('Directive id'))),
      v.description('Directives linked to the rule'),
    ),
    displayName: v.pipe(
      v.string(),
      v.description('Rule name'),
      v.metadata({ examples: ['Security policy'] }),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('Is the rule enabled'),
      v.metadata({ examples: [true] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Rule id'),
      v.metadata({ examples: ['0c1713ae-cb9d-4f7b-abda-ca38c5d643ea'] }),
    ),
    longDescription: v.pipe(
      v.string(),
      v.description('Rule documentation'),
      v.metadata({
        examples: ['This rules should be applied to all Linux nodes required basic hardening'],
      }),
    ),
    shortDescription: v.pipe(
      v.string(),
      v.description('One line rule description'),
      v.metadata({ examples: ['Baseline applying CIS guidelines'] }),
    ),
    system: v.pipe(
      v.boolean(),
      v.description('If true it is an internal Rudder rule'),
      v.metadata({ examples: [false] }),
    ),
    tags: v.array(
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Value of the `name` key'),
              v.metadata({ examples: ['value'] }),
            ),
          }),
        ),
        v.metadata({ examples: [{ customer: 'MyCompany' }] }),
      ),
    ),
    targets: RuleTargetsSchema,
  }),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const RuleCategorySchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Rules category description'),
      v.metadata({ examples: ['Baseline applying CIS guidelines'] }),
    ),
  ),
  id: v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      '{autogenerated}',
    ),
    v.description('Rule category id, only provide it when needed.'),
    v.metadata({ examples: ['32d013f7-b6d8-46c8-99d3-016307fa66c0'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Name of the rule category'),
    v.metadata({ examples: ['Security policies'] }),
  ),
  parent: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The parent category of the rules'),
    v.metadata({ examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'] }),
  ),
})

export type RuleCategory = v.InferOutput<typeof RuleCategorySchema>

export const RuleCategoryUpdateSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Rules category description'),
      v.metadata({ examples: ['Baseline applying CIS guidelines'] }),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description('Name of the rule category'),
    v.metadata({ examples: ['Security policies'] }),
  ),
  parent: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The parent category of the rules'),
    v.metadata({ examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'] }),
  ),
})

export type RuleCategoryUpdate = v.InferOutput<typeof RuleCategoryUpdateSchema>

export const RuleNewSchema = v.partial(
  v.object({
    category: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The parent category id. If provided, the new rule will be in this parent category',
      ),
      v.metadata({ examples: ['38e0c6ea-917f-47b8-82e0-e6a1d3dd62ca'] }),
    ),
    directives: v.pipe(
      v.array(v.pipe(v.string(), v.description('Directive id'))),
      v.description('Directives linked to the rule'),
    ),
    displayName: v.pipe(
      v.string(),
      v.description('Rule name'),
      v.metadata({ examples: ['Security policy'] }),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('Is the rule enabled'),
      v.metadata({ examples: [true] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Rule id'),
      v.metadata({ examples: ['0c1713ae-cb9d-4f7b-abda-ca38c5d643ea'] }),
    ),
    longDescription: v.pipe(
      v.string(),
      v.description('Rule documentation'),
      v.metadata({
        examples: ['This rules should be applied to all Linux nodes required basic hardening'],
      }),
    ),
    shortDescription: v.pipe(
      v.string(),
      v.description('One line rule description'),
      v.metadata({ examples: ['Baseline applying CIS guidelines'] }),
    ),
    source: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The id of the rule the clone will be based onto. If this parameter if provided, the new rule will be a clone of this source. Other value will override values from the source.',
      ),
      v.metadata({ examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'] }),
    ),
    system: v.pipe(
      v.boolean(),
      v.description('If true it is an internal Rudder rule'),
      v.metadata({ examples: [false] }),
    ),
    tags: v.array(
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Value of the `name` key'),
              v.metadata({ examples: ['value'] }),
            ),
          }),
        ),
        v.metadata({ examples: [{ customer: 'MyCompany' }] }),
      ),
    ),
    targets: RuleTargetsSchema,
  }),
)

export type RuleNew = v.InferOutput<typeof RuleNewSchema>

export const RuleWithCategorySchema = v.partial(
  v.object({
    category: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The parent category id.'),
      v.metadata({ examples: ['38e0c6ea-917f-47b8-82e0-e6a1d3dd62ca'] }),
    ),
    directives: v.pipe(
      v.array(v.pipe(v.string(), v.description('Directive id'))),
      v.description('Directives linked to the rule'),
    ),
    displayName: v.pipe(
      v.string(),
      v.description('Rule name'),
      v.metadata({ examples: ['Security policy'] }),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('Is the rule enabled'),
      v.metadata({ examples: [true] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Rule id'),
      v.metadata({ examples: ['0c1713ae-cb9d-4f7b-abda-ca38c5d643ea'] }),
    ),
    longDescription: v.pipe(
      v.string(),
      v.description('Rule documentation'),
      v.metadata({
        examples: ['This rules should be applied to all Linux nodes required basic hardening'],
      }),
    ),
    shortDescription: v.pipe(
      v.string(),
      v.description('One line rule description'),
      v.metadata({ examples: ['Baseline applying CIS guidelines'] }),
    ),
    system: v.pipe(
      v.boolean(),
      v.description('If true it is an internal Rudder rule'),
      v.metadata({ examples: [false] }),
    ),
    tags: v.array(
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Value of the `name` key'),
              v.metadata({ examples: ['value'] }),
            ),
          }),
        ),
        v.metadata({ examples: [{ customer: 'MyCompany' }] }),
      ),
    ),
    targets: RuleTargetsSchema,
  }),
)

export type RuleWithCategory = v.InferOutput<typeof RuleWithCategorySchema>

export const SecretsSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('The description of the secret to identify it more easily'),
      v.metadata({ examples: ['Password of my super secret user account'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the secret used as a reference on the value'),
      v.metadata({ examples: ['secret-password'] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('The value of the secret it will not be exposed in the interface'),
      v.metadata({ examples: ['nj-k;EO32!kFWewn2Nk,u'] }),
    ),
  }),
)

export type Secrets = v.InferOutput<typeof SecretsSchema>

export const TechniquesSchema = v.array(EditorTechniqueSchema)

export type Techniques = v.InferOutput<typeof TechniquesSchema>

export const TechniquesResourcesSchema = v.array(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description("Resource's name"),
        v.metadata({ examples: ['apply-policy.robot'] }),
      ),
      state: v.pipe(
        v.string(),
        v.description('State of the resource'),
        v.metadata({ examples: ['untouched'] }),
      ),
    }),
  ),
)

export type TechniquesResources = v.InferOutput<typeof TechniquesResourcesSchema>

export const TechniquesRevisionsSchema = v.array(
  v.object({
    author: v.pipe(
      v.string(),
      v.description("Commit's author"),
      v.metadata({ examples: ['admin'] }),
    ),
    date: v.pipe(
      v.string(),
      v.description("Commit's date"),
      v.metadata({ examples: ['2022-06-14T16:20:40+02:00'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description("Commit's message"),
      v.metadata({ examples: ['Committing technique bar'] }),
    ),
    revision: v.pipe(
      v.string(),
      v.description('Revision ID'),
      v.metadata({ examples: ['6faf7e9c47f2c3a41784598b5acf2883bd4e1e08'] }),
    ),
  }),
)

export type TechniquesRevisions = v.InferOutput<typeof TechniquesRevisionsSchema>

export const TechniquesVersionsSchema = v.array(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Technique name')),
        versions: v.pipe(
          v.array(v.pipe(v.string(), v.description('Technique version'))),
          v.description('Available versions for this technique'),
        ),
      }),
    ),
    v.metadata({ examples: [{ name: 'userManagement', version: ['1.0', '1.2', '3.0'] }] }),
  ),
)

export type TechniquesVersions = v.InferOutput<typeof TechniquesVersionsSchema>

export const UsersSchema = v.partial(
  v.object({
    isPreHahed: v.pipe(
      v.union([v.literal(false), v.literal(true)]),
      v.description(
        'If you want to provide hashed password set this property to `true` otherwise we will hash the plain password and store the hash',
      ),
    ),
    password: v.pipe(
      v.string(),
      v.description('this password will be hashed for you if the `isPreHashed` is set on false'),
      v.metadata({ examples: ['passwdWillBeStoredHashed'] }),
    ),
    role: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
      v.description("Defined user's permissions"),
    ),
    username: v.pipe(v.string(), v.metadata({ examples: ['John Doe'] })),
  }),
)

export type Users = v.InferOutput<typeof UsersSchema>

export const ValidatedUserSchema = v.pipe(
  v.object({
    isValidated: v.pipe(
      v.boolean(),
      v.description("whether the user's actions generate chanque-request or not"),
    ),
    userExists: v.pipe(v.boolean(), v.description('whether the user exists in file or not')),
    username: v.pipe(v.string(), v.metadata({ examples: ['John Do'] })),
  }),
  v.description('list of users with their workflow settings'),
)

export type ValidatedUser = v.InferOutput<typeof ValidatedUserSchema>

export const ArchiveKindParamsSchema = v.pipe(
  v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
  v.metadata({ examples: ['full'] }),
)
export const ChangeRequestIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
  v.description('Change request id'),
  v.metadata({ examples: [37] }),
)
export const ComplianceLevelParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '10',
  ),
  v.metadata({ examples: [4], default: 10 }),
)
export const CompliancePercentPrecisionParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '2',
  ),
  v.metadata({ examples: [0], default: 2 }),
)
export const DatasourceIdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['test-data-source'] }),
)
export const DirectiveIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
)
export const GroupCategoryIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('Group category id'),
  v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
)
export const GroupIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
)
export const IncludeParamsSchema = v.pipe(
  v.optional(v.string(), 'default'),
  v.metadata({ examples: ['minimal'] }),
)
export const NodeCompositionParamsSchema = v.pipe(
  v.optional(v.picklist(['and', 'or']), 'and'),
  v.metadata({ examples: ['and'] }),
)
export const NodeDeleteModeParamsSchema = v.pipe(
  v.optional(v.picklist(['move', 'erase']), 'move'),
  v.metadata({ examples: ['move'] }),
)
export const NodeIdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
)
export const NodeIdsParamsSchema = v.pipe(
  v.optional(v.string(), 'default'),
  v.metadata({ examples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'] }),
)
export const NodeSelectParamsSchema = v.optional(v.string(), 'node')
export const ParameterIdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['rudder_file_edit_header'] }),
)
export const RuleCategoryIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('Rule category id'),
  v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
)
export const RuleIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
)
export const SecretNameParamsSchema = v.string()
export const SettingAllowedNetworksParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
)
export const SettingIdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['global_policy_mode'] }),
)
export const TechniqueIdParamsSchema = v.pipe(
  v.string(),
  v.description('Technique ID'),
  v.metadata({ examples: ['userManagement'] }),
)
export const TechniqueVersionParamsSchema = v.pipe(
  v.string(),
  v.description('Technique version'),
  v.metadata({ examples: ['6.0'] }),
)
export const UsernameParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] }))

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
      schema: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'Start execution with config [20200218-112602-11ce4f64]\nHostname        M| State         Technique                 Component                 Key                Message 192.168.210.5   E| compliant     Common                    ncf Initialization                           Configuration library initialization was correct 192.168.210.5   E| compliant     Common                    Update                                       Policy and configuration library are already up to date. No action required. [...]\n## Summary ##################################################################### 90 components verified in 15 directives\n  => 62 components in Enforce mode\n      -> 48 compliant\n      -> 13 not-applicable\n      -> 1 error\n  => 28 components in Audit mode\n      -> 15 compliant\n      -> 3 not-applicable\n      -> 10 non-compliant\nExecution time: 8.89s ################################################################################',
          ],
        }),
      ),
    },
  },
  description: 'Agent output',
}

export const getApiChangeRequestsHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('listChangeRequests'), v.description('The id of the action')),
    data: v.object({ rules: v.array(ChangeRequestSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getArchivesExportHandler = defineHandler({
  query: v.partial(
    v.object({
      rules: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.any()),
      ),
      directives: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.any()),
      ),
      techniques: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.any()),
      ),
      groups: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.any()),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all (default)', 'none', 'directives', 'techniques', 'groups'])),
      ),
    }),
  ),
})

export const postArchivesImportHandler = defineHandler({
  form: v.partial(
    v.object({
      archive: v.pipe(
        v.file(),
        v.description(
          'The ZIP archive file containing policies in a conventional layout and serialization format',
        ),
      ),
    }),
  ),
  response: v.object({
    action: v.pipe(v.literal('import'), v.description('The id of the action')),
    data: v.pipe(
      v.partial(v.object({ archiveImported: v.boolean() })),
      v.description('Details about archive import process'),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getBrandingHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('getBrandingConf'), v.description('The id of the action')),
    data: v.object({ branding: BrandingConfSchema }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postBrandingHandler = defineHandler({
  json: BrandingConfSchema,
  response: v.object({
    action: v.pipe(v.literal('updateBRandingConf'), v.description('The id of the action')),
    data: v.object({ branding: BrandingConfSchema }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postBrandingReloadHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('getBrandingConf'), v.description('The id of the action')),
    data: v.object({ branding: BrandingConfSchema }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getChangeRequestsChangeRequestIdHandler = defineHandler({
  param: v.object({
    changeRequestId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('Change request id'),
      v.metadata({ examples: [37] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('changeRequestDetails'), v.description('The id of the action')),
    data: v.object({ rules: v.array(ChangeRequestSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postChangeRequestsChangeRequestIdHandler = defineHandler({
  param: v.object({
    changeRequestId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('Change request id'),
      v.metadata({ examples: [37] }),
    ),
  }),
  json: v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Change request description')),
      name: v.pipe(v.string(), v.description('Change request name')),
    }),
  ),
  response: v.object({
    action: v.pipe(v.literal('updateChangeRequest'), v.description('The id of the action')),
    data: v.object({ rules: v.array(ChangeRequestSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const deleteChangeRequestsChangeRequestIdHandler = defineHandler({
  param: v.object({
    changeRequestId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('Change request id'),
      v.metadata({ examples: [37] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('declineChangeRequest'), v.description('The id of the action')),
    data: v.object({ rules: v.array(ChangeRequestSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postChangeRequestsChangeRequestIdAcceptHandler = defineHandler({
  param: v.object({
    changeRequestId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description('Change request id'),
      v.metadata({ examples: [37] }),
    ),
  }),
  json: v.partial(
    v.object({
      status: v.pipe(
        v.picklist(['pending deployment', 'deployed']),
        v.description('New status of the change request'),
        v.metadata({ examples: ['deployed'] }),
      ),
    }),
  ),
  response: v.object({
    action: v.pipe(v.literal('acceptChangeRequest'), v.description('The id of the action')),
    data: v.object({ rules: v.array(ChangeRequestSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getComplianceHandler = defineHandler({
  query: v.object({
    precision: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '2',
      ),
      v.metadata({ examples: [0], default: 2 }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('getGlobalCompliance'), v.description('The id of the action')),
    data: v.object({
      globalCompliance: v.object({
        compliance: v.pipe(
          v.number(),
          v.description('Global compliance level (`-1` when no policies are defined)'),
          v.metadata({ examples: [57] }),
        ),
        complianceDetails: v.optional(
          v.partial(
            v.object({
              error: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1.32] }),
              ),
              noReport: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [36.18] }),
              ),
              successAlreadyOK: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [48.68] }),
              ),
              successNotApplicable: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [5.92] }),
              ),
              successRepaired: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [2.63] }),
              ),
              unexpectedMissingComponent: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [2.63] }),
              ),
              unexpectedUnknownComponent: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [2.63] }),
              ),
            }),
          ),
        ),
      }),
    }),
    result: v.pipe(
      v.picklist(['success', 'error']),
      v.description('Result of the request'),
      v.metadata({ examples: ['success'] }),
    ),
  }),
})

export const getComplianceNodesHandler = defineHandler({
  query: v.object({
    level: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ examples: [4], default: 10 }),
    ),
    precision: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '2',
      ),
      v.metadata({ examples: [0], default: 2 }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('getNodesCompliance'), v.description('The id of the action')),
    data: v.object({
      nodes: v.array(
        v.object({
          compliance: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Rule compliance level'),
            v.metadata({ examples: [57.43] }),
          ),
          complianceDetails: v.partial(
            v.object({
              error: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1.32] }),
              ),
              noReport: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [36.18] }),
              ),
              successAlreadyOK: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [48.68] }),
              ),
              successNotApplicable: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [5.92] }),
              ),
              successRepaired: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [2.63] }),
              ),
              unexpectedMissingComponent: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [2.63] }),
              ),
              unexpectedUnknownComponent: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [2.63] }),
              ),
            }),
          ),
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('id of the node'),
            v.metadata({ examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'] }),
          ),
          mode: v.picklist(['full-compliance', 'changes-only', 'reports-disabled']),
        }),
      ),
    }),
    result: v.pipe(
      v.picklist(['success', 'error']),
      v.description('Result of the request'),
      v.metadata({ examples: ['success'] }),
    ),
  }),
})

export const getComplianceNodesNodeIdHandler = defineHandler({
  param: v.object({
    nodeId: v.pipe(v.string(), v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })),
  }),
  query: v.object({
    level: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ examples: [4], default: 10 }),
    ),
    precision: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '2',
      ),
      v.metadata({ examples: [0], default: 2 }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('getNodeCompliance'), v.description('The id of the action')),
    data: v.object({
      nodes: v.array(
        v.object({
          compliance: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Rule compliance level'),
            v.metadata({ examples: [57.43] }),
          ),
          complianceDetails: v.partial(
            v.object({
              error: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1.32] }),
              ),
              noReport: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [36.18] }),
              ),
              successAlreadyOK: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [48.68] }),
              ),
              successNotApplicable: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [5.92] }),
              ),
              successRepaired: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [2.63] }),
              ),
              unexpectedMissingComponent: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [2.63] }),
              ),
              unexpectedUnknownComponent: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [2.63] }),
              ),
            }),
          ),
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('id of the node'),
            v.metadata({ examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'] }),
          ),
          mode: v.picklist(['full-compliance', 'changes-only', 'reports-disabled']),
        }),
      ),
    }),
    result: v.pipe(
      v.picklist(['success', 'error']),
      v.description('Result of the request'),
      v.metadata({ examples: ['success'] }),
    ),
  }),
})

export const getComplianceRulesHandler = defineHandler({
  query: v.object({
    level: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ examples: [4], default: 10 }),
    ),
    precision: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '2',
      ),
      v.metadata({ examples: [0], default: 2 }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('getRulesCompliance'), v.description('The id of the action')),
    data: v.object({
      rules: v.array(
        v.object({
          compliance: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Rule compliance level'),
            v.metadata({ examples: [57.43] }),
          ),
          complianceDetails: v.partial(
            v.object({
              error: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1.32] }),
              ),
              noReport: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [36.18] }),
              ),
              successAlreadyOK: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [48.68] }),
              ),
              successNotApplicable: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [5.92] }),
              ),
              successRepaired: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [2.63] }),
              ),
              unexpectedMissingComponent: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [2.63] }),
              ),
              unexpectedUnknownComponent: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [2.63] }),
              ),
            }),
          ),
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('id of the rule'),
            v.metadata({ examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'] }),
          ),
          mode: v.picklist(['full-compliance', 'changes-only', 'reports-disabled']),
        }),
      ),
    }),
    result: v.pipe(
      v.picklist(['success', 'error']),
      v.description('Result of the request'),
      v.metadata({ examples: ['success'] }),
    ),
  }),
})

export const getComplianceRulesRuleIdHandler = defineHandler({
  param: v.object({
    ruleId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
    ),
  }),
  query: v.object({
    level: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ examples: [4], default: 10 }),
    ),
    precision: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '2',
      ),
      v.metadata({ examples: [0], default: 2 }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('getRuleCompliance'), v.description('The id of the action')),
    data: v.object({
      rules: v.array(
        v.object({
          compliance: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Rule compliance level'),
            v.metadata({ examples: [57.43] }),
          ),
          complianceDetails: v.partial(
            v.object({
              error: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1.32] }),
              ),
              noReport: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [36.18] }),
              ),
              successAlreadyOK: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [48.68] }),
              ),
              successNotApplicable: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [5.92] }),
              ),
              successRepaired: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [2.63] }),
              ),
              unexpectedMissingComponent: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [2.63] }),
              ),
              unexpectedUnknownComponent: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [2.63] }),
              ),
            }),
          ),
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('id of the rule'),
            v.metadata({ examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'] }),
          ),
          mode: v.picklist(['full-compliance', 'changes-only', 'reports-disabled']),
        }),
      ),
    }),
    result: v.pipe(
      v.picklist(['success', 'error']),
      v.description('Result of the request'),
      v.metadata({ examples: ['success'] }),
    ),
  }),
})

export const getCveHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('getAllCve'), v.description('The id of the action')),
    data: v.object({ CVEs: v.array(CveDetailsSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postCveCheckHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('checkCVE'), v.description('The id of the action')),
    data: v.object({ cveChecks: v.array(CveCheckSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getCveCheckConfigHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('getCVECheckConfiguration'), v.description('The id of the action')),
    data: v.partial(
      v.object({
        apiKey: v.pipe(v.string(), v.description('Token used by to contact the API to check CVE')),
        url: v.pipe(
          v.string(),
          v.description('Url used to check CVE'),
          v.metadata({ examples: ['https://api.rudder.io/cve/v1/'] }),
        ),
      }),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postCveCheckConfigHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        apiKey: v.pipe(v.string(), v.description('Token used by to contact the API to check CVE')),
        url: v.pipe(
          v.string(),
          v.description('Url used to check CVE'),
          v.metadata({ examples: ['https://api.rudder.io/cve/v1/'] }),
        ),
      }),
    ),
    v.description('CVE check config'),
  ),
  response: v.object({
    action: v.pipe(v.literal('updateCVECheckConfiguration'), v.description('The id of the action')),
    data: v.partial(
      v.object({
        apiKey: v.pipe(v.string(), v.description('Token used by to contact the API to check CVE')),
        url: v.pipe(
          v.string(),
          v.description('Url used to check CVE'),
          v.metadata({ examples: ['https://api.rudder.io/cve/v1/'] }),
        ),
      }),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getCveCheckLastHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('getLastCVECheck'), v.description('The id of the action')),
    data: v.object({ CVEChecks: v.array(CveCheckSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postCveListHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        cveIds: v.array(
          v.pipe(v.string(), v.description('CVE id'), v.metadata({ examples: ['CVE-2019-5953'] })),
        ),
      }),
    ),
    v.description('cveList'),
  ),
  response: v.object({
    action: v.pipe(v.literal('getCVEList'), v.description('The id of the action')),
    data: v.object({ CVEs: v.array(CveDetailsSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postCveUpdateIndexHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        url: v.pipe(
          v.string(),
          v.description('Url used to update CVE, will default to one set in config'),
          v.metadata({ examples: ['https://nvd.nist.gov/feeds/json/cve/1.1'] }),
        ),
        years: v.array(
          v.pipe(
            v.string(),
            v.description('Year of the CVE archive to download'),
            v.metadata({ examples: ['2019'] }),
          ),
        ),
      }),
    ),
    v.description('CVE update config'),
  ),
  response: v.object({
    action: v.pipe(v.literal('updateCVE'), v.description('The id of the action')),
    data: v.object({
      CVEs: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12345] })),
    }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postCveUpdateFsHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('readCVEfromFS'), v.description('The id of the action')),
    data: v.object({
      CVEs: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12345] })),
    }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getDatasourcesHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('getAllDataSources'), v.description('The id of the action')),
    data: v.object({ datasources: v.array(DatasourceSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const putDatasourcesHandler = defineHandler({
  json: DatasourceSchema,
  response: v.object({
    action: v.pipe(v.literal('createDataSource'), v.description('The id of the action')),
    data: v.pipe(
      v.object({ datasources: v.array(DatasourceSchema) }),
      v.description('Information about the data sources'),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postDatasourcesReloadHandler = defineHandler({
  response: v.object({
    action: v.pipe(
      v.literal('ReloadAllDatasourcesAllNodes'),
      v.description('The id of the action'),
    ),
    data: v.pipe(
      v.string(),
      v.metadata({
        examples: ['Data for all nodes, for all configured data sources are going to be updated'],
      }),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postDatasourcesReloadDatasourceIdHandler = defineHandler({
  param: v.object({
    datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
  }),
  response: v.object({
    action: v.pipe(v.literal('ReloadOneDatasourceAllNodes'), v.description('The id of the action')),
    data: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          "Data for all nodes, for the 'test-data-source' data source are going to be updated",
        ],
      }),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getDatasourcesDatasourceIdHandler = defineHandler({
  param: v.object({
    datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
  }),
  response: v.object({
    action: v.pipe(v.literal('getDataSource'), v.description('The id of the action')),
    data: v.object({ datasources: v.array(DatasourceSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postDatasourcesDatasourceIdHandler = defineHandler({
  param: v.object({
    datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
  }),
  json: DatasourceSchema,
  response: v.object({
    action: v.pipe(v.literal('updateDataSource'), v.description('The id of the action')),
    data: v.object({ datasources: v.array(DatasourceSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const deleteDatasourcesDatasourceIdHandler = defineHandler({
  param: v.object({
    datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
  }),
  response: v.object({
    action: v.pipe(v.literal('deleteDataSource'), v.description('The id of the action')),
    data: v.object({ datasources: v.array(DatasourceSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getDirectivesHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('listDirectives'), v.description('The id of the action')),
    data: v.object({ directives: v.array(DirectiveSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const putDirectivesHandler = defineHandler({
  json: DirectiveNewSchema,
  response: v.object({
    action: v.pipe(v.literal('createDirective'), v.description('The id of the action')),
    data: v.object({ directives: v.array(DirectiveSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getDirectivesDirectiveIdHandler = defineHandler({
  param: v.object({
    directiveId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('directiveDetails'), v.description('The id of the action')),
    data: v.object({ directives: v.array(DirectiveSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postDirectivesDirectiveIdHandler = defineHandler({
  param: v.object({
    directiveId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
    ),
  }),
  json: DirectiveSchema,
  response: v.object({
    action: v.pipe(v.literal('updateDirective'), v.description('The id of the action')),
    data: v.object({ directives: v.array(DirectiveSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const deleteDirectivesDirectiveIdHandler = defineHandler({
  param: v.object({
    directiveId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('deleteDirective'), v.description('The id of the action')),
    data: v.object({ directives: v.array(DirectiveSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postDirectivesDirectiveIdCheckHandler = defineHandler({
  param: v.object({
    directiveId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
    ),
  }),
  json: DirectiveSchema,
  response: v.object({
    action: v.pipe(v.literal('checkDirective'), v.description('The id of the action')),
    data: v.object({ directives: v.array(DirectiveSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getGroupsHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('listGroups'), v.description('The id of the action')),
    data: v.object({ groups: v.array(GroupSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const putGroupsHandler = defineHandler({
  json: GroupNewSchema,
  response: v.object({
    action: v.pipe(v.literal('createGroup'), v.description('The id of the action')),
    data: v.object({ groups: v.array(GroupSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const putGroupsCategoriesHandler = defineHandler({
  json: GroupCategorySchema,
  response: v.object({
    action: v.pipe(v.literal('CreateGroupCategory'), v.description('The id of the action')),
    data: v.object({ groupCategories: v.array(GroupCategorySchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getGroupsCategoriesGroupCategoryIdHandler = defineHandler({
  param: v.object({
    groupCategoryId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Group category id'),
      v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('GetGroupCategoryDetails'), v.description('The id of the action')),
    data: v.object({ groupCategories: v.array(GroupCategorySchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postGroupsCategoriesGroupCategoryIdHandler = defineHandler({
  param: v.object({
    groupCategoryId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Group category id'),
      v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
    ),
  }),
  json: GroupCategoryUpdateSchema,
  response: v.object({
    action: v.pipe(v.literal('UpdateGroupCategory'), v.description('The id of the action')),
    data: v.object({ groupCategories: v.array(GroupCategorySchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const deleteGroupsCategoriesGroupCategoryIdHandler = defineHandler({
  param: v.object({
    groupCategoryId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Group category id'),
      v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('DeleteGroupCategory'), v.description('The id of the action')),
    data: v.object({ groupCategories: v.array(GroupCategorySchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getGroupsTreeHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('GetGroupTree'), v.description('The id of the action')),
    data: v.pipe(
      v.object({
        groupCategories: v.pipe(
          v.object({}),
          v.description('Group tree'),
          v.metadata({ examples: [null] }),
        ),
      }),
      v.metadata({
        examples: [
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
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getGroupsGroupIdHandler = defineHandler({
  param: v.object({
    groupId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('groupDetails'), v.description('The id of the action')),
    data: v.object({ groups: v.array(GroupSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postGroupsGroupIdHandler = defineHandler({
  param: v.object({
    groupId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
    ),
  }),
  json: GroupUpdateSchema,
  response: v.object({
    action: v.pipe(v.literal('updateGroup'), v.description('The id of the action')),
    data: v.object({ groups: v.array(GroupSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const deleteGroupsGroupIdHandler = defineHandler({
  param: v.object({
    groupId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('deleteGroup'), v.description('The id of the action')),
    data: v.object({ groups: v.array(GroupSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postGroupsGroupIdReloadHandler = defineHandler({
  param: v.object({
    groupId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('reloadGroup'), v.description('The id of the action')),
    data: v.object({ groups: v.array(GroupSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getInfoHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('apiGeneralInformations'), v.description('The id of the action')),
    data: v.object({
      availableVersions: v.array(ApiVersionsSchema),
      documentation: v.pipe(v.string(), v.description('Link to Rudder API description')),
      endpoints: v.array(ApiEndpointsSchema),
    }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getInfoDetailsEndpointNameHandler = defineHandler({
  param: v.object({
    endpointName: v.pipe(v.string(), v.metadata({ examples: ['listAcceptedNodes'] })),
  }),
  response: v.object({
    action: v.pipe(v.literal('apiInformations'), v.description('The id of the action')),
    data: v.object({
      documentation: v.pipe(v.string(), v.description('Link to Rudder API description')),
      endpointName: v.pipe(
        v.string(),
        v.description('The endpoint name as key and the endpoint description as value'),
      ),
      endpoints: v.array(
        v.pipe(
          v.partial(v.object({ httpVerb: v.any(), version: ApiVersionSchema })),
          v.description('Supported path and version for that endpoint'),
          v.metadata({
            examples: [
              '{\n  "listAcceptedNodes": "List all accepted nodes with configurable details level",\n  "GET": "[8,9,10,11,12,13] /nodes"\n}',
            ],
          }),
        ),
      ),
    }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getInfoSectionIdHandler = defineHandler({
  param: v.object({ sectionId: v.pipe(v.string(), v.metadata({ examples: ['nodes'] })) }),
  response: v.object({
    action: v.pipe(v.literal('apiSubInformations'), v.description('The id of the action')),
    data: v.object({
      availableVersions: v.array(ApiVersionsSchema),
      documentation: v.pipe(v.string(), v.description('Link to Rudder API description')),
      endpoints: v.array(ApiEndpointsSchema),
    }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getInventoriesInfoHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('queueInformation'), v.description('The id of the action')),
    data: v.pipe(
      v.object({
        queueMaxSize: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [50] })),
        queueSaturated: v.pipe(
          v.boolean(),
          v.description('Is the inventory queue full'),
          v.metadata({ examples: [false] }),
        ),
      }),
      v.description('Information about the service'),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postInventoriesUploadHandler = defineHandler({
  form: v.partial(
    v.object({
      file: v.pipe(
        v.file(),
        v.description(
          'The inventory file. The original file name is used to check extension, that should be .xml[.gz] or .ocs[.gz]',
        ),
      ),
      signature: v.pipe(
        v.file(),
        v.description(
          'The signature file. The original file name is used to check extension, that should be ${originalInventoryFileName}.sign[.gz]',
        ),
      ),
    }),
  ),
  response: v.object({
    action: v.pipe(v.literal('uploadInventory'), v.description('The id of the action')),
    data: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          "Inventory 'file.xml' for Node 'c1bab9fc-bcf6-4d59-a397-84c8e2fc06c0' added to processing queue.",
        ],
      }),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postInventoriesWatcherRestartHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('fileWatcherRestart'), v.description('The id of the action')),
    data: v.pipe(v.string(), v.metadata({ examples: ['Incoming inventory watcher restarted'] })),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postInventoriesWatcherStartHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('fileWatcherStart'), v.description('The id of the action')),
    data: v.pipe(v.string(), v.metadata({ examples: ['Incoming inventory watcher started'] })),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postInventoriesWatcherStopHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('fileWatcherStop'), v.description('The id of the action')),
    data: v.pipe(v.string(), v.metadata({ examples: ['Incoming inventory watcher stopped'] })),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getMethodsHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
    data: v.object({ methods: MethodsSchema }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postMethodsReloadHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
    data: v.object({ methods: MethodsSchema }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getNodesHandler = defineHandler({
  query: v.object({
    include: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['minimal'] })),
    composition: v.pipe(
      v.optional(v.picklist(['and', 'or']), 'and'),
      v.metadata({ examples: ['and'] }),
    ),
    select: v.optional(v.string(), 'node'),
  }),
  response: v.object({
    action: v.pipe(v.literal('listAcceptedNodes'), v.description('The id of the action')),
    data: v.pipe(
      v.object({ nodes: v.array(NodeFullSchema) }),
      v.description('Information about the nodes'),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const putNodesHandler = defineHandler({
  json: NodeAddSchema,
  response: v.object({
    action: v.pipe(v.literal('createNode'), v.description('The id of the action')),
    data: v.object({
      created: v.array(
        v.pipe(
          v.string(),
          v.description('created nodes ID'),
          v.metadata({ examples: ['378740d3-c4a9-4474-8485-478e7e52db52'] }),
        ),
      ),
      failed: v.array(v.pipe(v.string(), v.description('failed nodes ID'))),
    }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postNodesApplyPolicyHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('applyPolicyAllNodes'), v.description('The id of the action')),
    data: v.array(
      v.partial(
        v.object({
          hostname: v.pipe(
            v.string(),
            v.description('Node hostname'),
            v.metadata({ examples: ['node.example.com'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description('Rudder id of the node'),
            v.metadata({ examples: ['249e14ac-2418-457c-a27d-1650907b13c7'] }),
          ),
          result: v.pipe(
            v.string(),
            v.description('Result or policy application trigger'),
            v.metadata({ examples: ['Started'] }),
          ),
        }),
      ),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getNodesPendingHandler = defineHandler({
  query: v.object({
    include: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['minimal'] })),
    composition: v.pipe(
      v.optional(v.picklist(['and', 'or']), 'and'),
      v.metadata({ examples: ['and'] }),
    ),
    select: v.optional(v.string(), 'node'),
  }),
  response: v.object({
    action: v.pipe(v.literal('listPendingNodes'), v.description('The id of the action')),
    data: v.pipe(
      v.object({ nodes: v.array(NodeFullSchema) }),
      v.description('Information about the nodes'),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postNodesPendingNodeIdHandler = defineHandler({
  param: v.object({
    nodeId: v.pipe(v.string(), v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })),
  }),
  json: v.partial(
    v.object({
      status: v.pipe(
        v.picklist(['accepted', 'refused']),
        v.description('New status of the pending node'),
        v.metadata({ examples: ['accepted'] }),
      ),
    }),
  ),
  response: v.object({
    action: v.pipe(v.literal('changePendingNodeStatus'), v.description('The id of the action')),
    data: v.pipe(
      v.object({ nodes: v.array(NodeFullSchema) }),
      v.description('Information about the node'),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getNodesStatusHandler = defineHandler({
  query: v.object({
    ids: v.pipe(
      v.optional(v.string(), 'default'),
      v.metadata({ examples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('getNodesStatus'), v.description('The id of the action')),
    data: v.pipe(
      v.object({
        nodes: v.pipe(
          v.array(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('Unique id of the node'),
                v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
              ),
              status: v.pipe(
                v.picklist(['pending', 'accepted', 'deleted', 'unknown']),
                v.description('Status of the node'),
              ),
            }),
          ),
          v.description('List of nodeId and associated status'),
        ),
      }),
      v.description('List of nodeId and associated status'),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getNodesNodeIdHandler = defineHandler({
  param: v.object({
    nodeId: v.pipe(v.string(), v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })),
  }),
  query: v.object({
    include: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['minimal'] })),
  }),
  response: v.object({
    action: v.pipe(v.literal('nodeDetails'), v.description('The id of the action')),
    data: v.pipe(
      v.object({ nodes: v.array(NodeFullSchema) }),
      v.description('Information about the node'),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postNodesNodeIdHandler = defineHandler({
  param: v.object({
    nodeId: v.pipe(v.string(), v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })),
  }),
  json: NodeSettingsSchema,
  response: v.object({
    action: v.pipe(v.literal('updateNode'), v.description('The id of the action')),
    data: v.pipe(
      v.object({ nodes: v.array(NodeFullSchema) }),
      v.description('Information about the node'),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const deleteNodesNodeIdHandler = defineHandler({
  param: v.object({
    nodeId: v.pipe(v.string(), v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })),
  }),
  query: v.object({
    mode: v.pipe(
      v.optional(v.picklist(['move', 'erase']), 'move'),
      v.metadata({ examples: ['move'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('deleteNode'), v.description('The id of the action')),
    data: v.pipe(
      v.object({ nodes: v.array(NodeFullSchema) }),
      v.description('Information about the node'),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postNodesNodeIdApplyPolicyHandler = defineHandler({
  param: v.object({
    nodeId: v.pipe(v.string(), v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })),
  }),
})

export const postNodesNodeIdFetchDataHandler = defineHandler({
  param: v.object({
    nodeId: v.pipe(v.string(), v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })),
  }),
  response: v.object({
    action: v.pipe(v.literal('ReloadAllDatasourcesOneNode'), v.description('The id of the action')),
    data: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for all configured data sources, is going to be updated",
        ],
      }),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postNodesNodeIdFetchDataDatasourceIdHandler = defineHandler({
  param: v.object({
    nodeId: v.pipe(v.string(), v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })),
    datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
  }),
  response: v.object({
    action: v.pipe(v.literal('ReloadOneDatasourceOneNode'), v.description('The id of the action')),
    data: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for ' test-data-source' data source, is going to be updated",
        ],
      }),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getNodesNodeIdInheritedPropertiesHandler = defineHandler({
  param: v.object({
    nodeId: v.pipe(v.string(), v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })),
  }),
  response: v.object({
    action: v.pipe(v.literal('nodeInheritedProperties'), v.description('The id of the action')),
    data: v.pipe(
      v.array(NodeInheritedPropertiesSchema),
      v.description('Information about the node inherited properties'),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getParametersHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('listParameters'), v.description('The id of the action')),
    data: v.pipe(v.object({ parameters: v.array(ParameterSchema) }), v.description('Parameters')),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const putParametersHandler = defineHandler({
  json: ParameterSchema,
  response: v.object({
    action: v.pipe(v.literal('createParameter'), v.description('The id of the action')),
    data: v.pipe(v.object({ parameters: v.array(ParameterSchema) }), v.description('Parameters')),
    id: v.pipe(
      v.string(),
      v.description('Id of the parameter'),
      v.metadata({ examples: ['rudder_file_edit_footer'] }),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getParametersParameterIdHandler = defineHandler({
  param: v.object({
    parameterId: v.pipe(v.string(), v.metadata({ examples: ['rudder_file_edit_header'] })),
  }),
  response: v.object({
    action: v.pipe(v.literal('parameterDetails'), v.description('The id of the action')),
    data: v.pipe(v.object({ parameters: v.array(ParameterSchema) }), v.description('Parameters')),
    id: v.pipe(
      v.string(),
      v.description('Id of the parameter'),
      v.metadata({ examples: ['rudder_file_edit_footer'] }),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postParametersParameterIdHandler = defineHandler({
  param: v.object({
    parameterId: v.pipe(v.string(), v.metadata({ examples: ['rudder_file_edit_header'] })),
  }),
  response: v.object({
    action: v.pipe(v.literal('updateParameter'), v.description('The id of the action')),
    data: v.pipe(v.object({ parameters: v.array(ParameterSchema) }), v.description('Parameters')),
    id: v.pipe(
      v.string(),
      v.description('Id of the parameter'),
      v.metadata({ examples: ['rudder_file_edit_footer'] }),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const deleteParametersParameterIdHandler = defineHandler({
  param: v.object({
    parameterId: v.pipe(v.string(), v.metadata({ examples: ['rudder_file_edit_header'] })),
  }),
  response: v.object({
    action: v.pipe(v.literal('deleteParameter'), v.description('The id of the action')),
    data: v.pipe(v.object({ parameters: v.array(ParameterSchema) }), v.description('Parameters')),
    id: v.pipe(
      v.string(),
      v.description('Id of the parameter'),
      v.metadata({ examples: ['rudder_file_edit_footer'] }),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getRulesHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('listRules'), v.description('The id of the action')),
    data: v.object({ rules: v.array(RuleSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const putRulesHandler = defineHandler({
  json: RuleNewSchema,
  response: v.object({
    action: v.pipe(v.literal('createRule'), v.description('The id of the action')),
    data: v.object({ rules: v.array(RuleSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const putRulesCategoriesHandler = defineHandler({
  json: RuleCategorySchema,
  response: v.object({
    action: v.pipe(v.literal('CreateRuleCategory'), v.description('The id of the action')),
    data: v.object({ ruleCategories: v.array(RuleCategorySchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getRulesCategoriesRuleCategoryIdHandler = defineHandler({
  param: v.object({
    ruleCategoryId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Rule category id'),
      v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('GetRuleCategoryDetails'), v.description('The id of the action')),
    data: v.object({ rulesCategories: v.array(RuleCategorySchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postRulesCategoriesRuleCategoryIdHandler = defineHandler({
  param: v.object({
    ruleCategoryId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Rule category id'),
      v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
    ),
  }),
  json: RuleCategoryUpdateSchema,
  response: v.object({
    action: v.pipe(v.literal('UpdateRuleCategory'), v.description('The id of the action')),
    data: v.object({ ruleCategories: v.array(RuleCategorySchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const deleteRulesCategoriesRuleCategoryIdHandler = defineHandler({
  param: v.object({
    ruleCategoryId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Rule category id'),
      v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('DeleteRuleCategory'), v.description('The id of the action')),
    data: v.object({ groupCategories: v.array(RuleCategorySchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getRulesTreeHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('GetRuleTree'), v.description('The id of the action')),
    data: v.pipe(
      v.object({
        ruleCategories: v.pipe(
          v.object({}),
          v.description('Rule tree'),
          v.metadata({ examples: [null] }),
        ),
      }),
      v.metadata({
        examples: [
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
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getRulesRuleIdHandler = defineHandler({
  param: v.object({
    ruleId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('ruleDetails'), v.description('The id of the action')),
    data: v.object({ rules: v.array(RuleSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postRulesRuleIdHandler = defineHandler({
  param: v.object({
    ruleId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
    ),
  }),
  json: RuleWithCategorySchema,
  response: v.object({
    action: v.pipe(v.literal('updateRule'), v.description('The id of the action')),
    data: v.object({ rules: v.array(RuleWithCategorySchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const deleteRulesRuleIdHandler = defineHandler({
  param: v.object({
    ruleId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('deleteRule'), v.description('The id of the action')),
    data: v.object({ rules: v.array(RuleSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postScaleoutrelayDemoteNodeIdHandler = defineHandler({
  param: v.object({
    nodeId: v.pipe(v.string(), v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })),
  }),
  response: v.object({
    action: v.pipe(v.literal('demoteToNode'), v.description('The id of the action')),
    data: v.pipe(
      v.string(),
      v.description('Success or error message'),
      v.metadata({ examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'] }),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postScaleoutrelayPromoteNodeIdHandler = defineHandler({
  param: v.object({
    nodeId: v.pipe(v.string(), v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })),
  }),
  response: v.object({
    action: v.pipe(v.literal('promoteToRelay'), v.description('The id of the action')),
    data: v.pipe(
      v.string(),
      v.description('Success or error message'),
      v.metadata({ examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'] }),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getSecretIndexHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('getAllSecrets'), v.description('The id of the action')),
    data: v.object({
      secrets: v.pipe(
        v.array(
          v.object({
            description: v.pipe(
              v.string(),
              v.description('The description of the secret to identify it more easily'),
              v.metadata({ examples: ['Password of my super secret user account'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('The name of the secret used as a reference on the value'),
              v.metadata({ examples: ['secret-password'] }),
            ),
          }),
        ),
        v.description('List of API version and status'),
      ),
    }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const putSecretIndexHandler = defineHandler({
  json: SecretsSchema,
  response: v.object({
    action: v.pipe(v.literal('addSecret'), v.description('The id of the action')),
    data: v.object({
      secrets: v.pipe(
        v.array(
          v.object({
            description: v.pipe(
              v.string(),
              v.description('The description of the secret to identify it more easily'),
              v.metadata({ examples: ['Password of my super secret user account'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('The name of the secret used as a reference on the value'),
              v.metadata({ examples: ['secret-password'] }),
            ),
          }),
        ),
        v.description('List of API version and status'),
      ),
    }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postSecretIndexHandler = defineHandler({
  json: SecretsSchema,
  response: v.object({
    action: v.pipe(v.literal('updateSecret'), v.description('The id of the action')),
    data: v.object({
      secrets: v.pipe(
        v.array(
          v.object({
            description: v.pipe(
              v.string(),
              v.description('The description of the secret to identify it more easily'),
              v.metadata({ examples: ['Password of my super secret user account'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('The name of the secret used as a reference on the value'),
              v.metadata({ examples: ['secret-password'] }),
            ),
          }),
        ),
        v.description('List of API version and status'),
      ),
    }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getSecretNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: v.object({
    action: v.pipe(v.literal('getSecret'), v.description('The id of the action')),
    data: v.object({
      secrets: v.pipe(
        v.array(
          v.object({
            description: v.pipe(
              v.string(),
              v.description('The description of the secret to identify it more easily'),
              v.metadata({ examples: ['Password of my super secret user account'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('The name of the secret used as a reference on the value'),
              v.metadata({ examples: ['secret-password'] }),
            ),
          }),
        ),
        v.description('List of API version and status'),
      ),
    }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const deleteSecretNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: v.object({
    action: v.pipe(v.literal('deleteSecret'), v.description('The id of the action')),
    data: v.object({
      secrets: v.pipe(
        v.array(
          v.object({
            description: v.pipe(
              v.string(),
              v.description('The description of the secret to identify it more easily'),
              v.metadata({ examples: ['Password of my super secret user account'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('The name of the secret used as a reference on the value'),
              v.metadata({ examples: ['secret-password'] }),
            ),
          }),
        ),
        v.description('List of API version and status'),
      ),
    }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getSettingsHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('getAllSettings'), v.description('The id of the action')),
    data: v.pipe(
      v.object({
        settings: v.object({
          allowed_networks: v.optional(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    allowed_networks: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Allowed network (`0.0.0.0/0` for no restriction `a.b.c.d/32` for one IP)',
                          ),
                          v.metadata({ examples: ['192.168.40.0/24'] }),
                        ),
                      ),
                      v.description('List of allowed networks'),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('Rudder id of the policy server'),
                      v.metadata({ examples: ['root'] }),
                    ),
                  }),
                ),
              ),
              v.description('List of allowed networks for each policy server (root and relays)'),
            ),
          ),
          change_message_prompt: v.optional(
            v.pipe(
              v.string(),
              v.description('Explanation to display'),
              v.metadata({ examples: ['Please provide a reason for this change'] }),
            ),
          ),
          display_recent_changes_graphs: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Display changes graphs'),
              v.metadata({ examples: [true] }),
            ),
          ),
          enable_change_message: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Enable change audit logs'),
              v.metadata({ examples: [true] }),
            ),
          ),
          enable_change_request: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Enable Change Requests'),
              v.metadata({ examples: [false] }),
            ),
          ),
          enable_javascript_directives: v.optional(
            v.pipe(
              v.string(),
              v.description('Enable script evaluation in Directives'),
              v.metadata({ examples: ['enabled'] }),
            ),
          ),
          enable_self_deployment: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Allow self deployment'),
              v.metadata({ examples: [true] }),
            ),
          ),
          enable_self_validation: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Allow self validation'),
              v.metadata({ examples: [true] }),
            ),
          ),
          first_run_hour: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('First agent run time - hour'),
              v.metadata({ examples: [0] }),
            ),
          ),
          first_run_minute: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('First agent run time - minute'),
              v.metadata({ examples: [0] }),
            ),
          ),
          global_policy_mode: v.optional(
            v.pipe(
              v.picklist(['enforce', 'audit']),
              v.description('Define the default setting for global policy mode'),
              v.metadata({ examples: ['enforce'] }),
            ),
          ),
          global_policy_mode_overridable: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Allow overrides on this default setting'),
              v.metadata({ examples: [true] }),
            ),
          ),
          heartbeat_frequency: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Send heartbeat every heartbeat_frequency runs (only on **changes-only** compliance mode)',
              ),
              v.metadata({ examples: [10] }),
            ),
          ),
          mandatory_change_message: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Make message mandatory'),
              v.metadata({ examples: [false] }),
            ),
          ),
          modified_file_ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of days to retain modified files'),
              v.metadata({ examples: [7] }),
            ),
          ),
          node_accept_duplicated_hostname: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Allow acceptation of a pending node when another one with the same hostname is already accepted',
            ),
            v.metadata({ examples: [false] }),
          ),
          node_onaccept_default_policyMode: v.optional(
            v.pipe(
              v.picklist(['default', 'enforce', 'audit']),
              v.description('Default policy mode for accepted node'),
              v.metadata({ examples: ['default'] }),
            ),
          ),
          node_onaccept_default_state: v.optional(
            v.pipe(
              v.picklist(['enabled', 'ignored', 'empty-policies', 'initializing', 'preparing-eol']),
              v.description('Set default state for node when they are accepted within Rudder'),
              v.metadata({ examples: ['enabled'] }),
            ),
          ),
          output_file_ttl: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of days to retain agent output files'),
              v.metadata({ examples: [7] }),
            ),
          ),
          relay_server_synchronization_method: v.optional(
            v.pipe(
              v.picklist(['classic', 'rsync', 'disabled']),
              v.description(
                'Method used to synchronize data between server and relays, either "classic" (agent protocol, default), "rsync" (use rsync to synchronize, that you\'ll need to be manually set up), or "disabled" (use third party system to transmit data)',
              ),
              v.metadata({ examples: ['classic'] }),
            ),
          ),
          relay_server_synchronize_policies: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "If **rsync** is set as a synchronization method, use rsync to synchronize policies between Rudder server and relays. If false, you'll have to synchronize policies yourself.",
              ),
              v.metadata({ examples: [true] }),
            ),
          ),
          relay_server_synchronize_shared_files: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "If **rsync** is set as a synchronization method, use rsync to synchronize shared files between Rudder server and relays. If false, you'll have to synchronize shared files yourself.",
              ),
            ),
          ),
          reporting_mode: v.optional(
            v.pipe(
              v.picklist(['full-compliance', 'changes-only', 'reports-disabled']),
              v.description('Compliance reporting mode'),
              v.metadata({ examples: ['full-compliance'] }),
            ),
          ),
          require_time_synchronization: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Require time synchronization between nodes and policy server'),
              v.metadata({ examples: [true] }),
            ),
          ),
          rudder_compute_changes: v.pipe(
            v.optional(v.boolean(), true),
            v.description('Compute list of changes (repaired reports) per rule'),
          ),
          rudder_compute_dyngroups_max_parallelism: v.pipe(
            v.optional(v.string(), '1'),
            v.description(
              'Set the parallelism to compute dynamic group, as a number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
            ),
          ),
          rudder_generation_compute_dyngroups: v.pipe(
            v.optional(v.boolean(), true),
            v.description('Recompute all dynamic groups at the start of policy generation'),
          ),
          rudder_generation_continue_on_error: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Policy generation continues on error during NodeConfiguration evaluation',
            ),
          ),
          rudder_generation_delay: v.pipe(
            v.optional(v.string(), '0 seconds'),
            v.description(
              'Set a delay before starting policy generation, this will allow you to accumulate changes before they are deployed to Nodes, and can also lessen webapp resources needs. The value is a number followed by the time unit needed (seconds/s, minutes/m, hours/h ...), ie "5m" for 5 minutes',
            ),
          ),
          rudder_generation_js_timeout: v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 30),
            v.description(
              'Policy generation JS evaluation of directive parameter timeout in seconds',
            ),
          ),
          rudder_generation_max_parallelism: v.pipe(
            v.optional(v.string(), 'x0.5'),
            v.description(
              'Set the policy generation parallelism, either as an number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
            ),
          ),
          rudder_generation_policy: v.pipe(
            v.optional(v.string(), 'all'),
            v.description(
              "Should policy generation be triggered automatically after a change (value 'all'), or should we wait until a manual launch (through api or UI, value 'onlyManual') or even no policy generation at all (value \"none\")",
            ),
          ),
          rudder_report_protocol_default: v.optional(
            v.pipe(
              v.picklist(['HTTPS', 'SYSLOG']),
              v.description('Default reporting protocol used'),
              v.metadata({ examples: ['HTTPS'] }),
            ),
          ),
          rudder_save_db_compliance_details: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Store all compliance details in database'),
          ),
          rudder_save_db_compliance_levels: v.pipe(
            v.optional(v.boolean(), true),
            v.description('Store all compliance levels in database'),
          ),
          rudder_verify_certificates: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Enforce certificate validation in all HTTPS calls'),
          ),
          run_frequency: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Agent run schedule - time between agent runs (in minutes)'),
              v.metadata({ examples: [5] }),
            ),
          ),
          send_metrics: v.optional(
            v.pipe(
              v.string(),
              v.description('Send anonymous usage statistics'),
              v.metadata({ examples: ['not defined'] }),
            ),
          ),
          splay_time: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Maximum delay after scheduled run time (random interval)'),
              v.metadata({ examples: [5] }),
            ),
          ),
          unexpected_unbound_var_values: v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Allows multiple reports for configuration based on a multivalued variable',
            ),
          ),
        }),
      }),
      v.description('Information about the setting'),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getSettingsAllowedNetworksNodeIdHandler = defineHandler({
  param: v.object({
    nodeId: v.pipe(v.string(), v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })),
  }),
  response: v.object({
    action: v.pipe(v.literal('getAllowedNetworks'), v.description('The id of the action')),
    data: v.pipe(
      v.object({
        settings: v.object({
          allowed_networks: v.pipe(
            v.array(v.any()),
            v.description('Array of allowed networks'),
            v.metadata({ examples: [['162.168.1.0/24', '192.168.2.0/24']] }),
          ),
        }),
      }),
      v.description('Information about the allowed_networks settings'),
    ),
    id: v.pipe(
      v.string(),
      v.description('Target policy server ID'),
      v.metadata({ examples: ['root'] }),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postSettingsAllowedNetworksNodeIdHandler = defineHandler({
  param: v.object({
    nodeId: v.pipe(v.string(), v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })),
  }),
  json: v.partial(
    v.object({
      value: v.pipe(
        v.object({}),
        v.description('New value of the allowed networks'),
        v.metadata({ examples: ['enforce'] }),
      ),
    }),
  ),
  response: v.object({
    action: v.pipe(v.literal('modifyAllowedNetworks'), v.description('The id of the action')),
    data: v.pipe(
      v.pipe(
        v.looseObject({
          allowed_networks: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('Array of allowed networks'),
              v.metadata({ examples: [['162.168.1.0/24', '192.168.2.0/24']] }),
            ),
          ),
        }),
        v.check((input) => ['settings'].every((key) => key in input)),
      ),
      v.description('Information about the allowed_networks settings'),
    ),
    id: v.optional(v.pipe(v.string(), v.description('The id of the modified node'))),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postSettingsAllowedNetworksNodeIdDiffHandler = defineHandler({
  param: v.object({
    nodeId: v.pipe(v.string(), v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })),
  }),
  json: v.partial(
    v.object({
      allowed_networks: v.partial(
        v.object({
          add: v.pipe(
            v.array(v.any()),
            v.description('List of networks to add to existing allowed networks for that server'),
            v.metadata({ examples: [['192.168.2.0/24', '192.168.0.0/16']] }),
          ),
          delete: v.pipe(
            v.array(v.any()),
            v.description(
              'List of networks to remove from existing allowed networks for that server',
            ),
            v.metadata({ examples: [['162.168.1.0/24']] }),
          ),
        }),
      ),
    }),
  ),
  response: v.object({
    action: v.pipe(v.literal('modifySetting'), v.description('The id of the action')),
    data: v.pipe(
      v.pipe(
        v.looseObject({
          allowed_networks: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('Array of allowed networks'),
              v.metadata({ examples: [['192.168.2.0/24', '192.168.0.0/16']] }),
            ),
          ),
        }),
        v.check((input) => ['settings'].every((key) => key in input)),
      ),
      v.description('Information about the allowed_networks settings'),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getSettingsSettingIdHandler = defineHandler({
  param: v.object({
    settingId: v.pipe(v.string(), v.metadata({ examples: ['global_policy_mode'] })),
  }),
  response: v.object({
    action: v.pipe(v.literal('getSetting'), v.description('The id of the action')),
    data: v.pipe(
      v.pipe(
        v.looseObject({
          settingId: v.optional(
            v.pipe(
              v.string(),
              v.description('Id and value of the property'),
              v.metadata({ examples: ['value'] }),
            ),
          ),
        }),
        v.check((input) => ['settings'].every((key) => key in input)),
      ),
      v.description('Information about the setting'),
    ),
    id: v.pipe(
      v.string(),
      v.description('Id of the setting'),
      v.metadata({ examples: ['global_policy_mode'] }),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postSettingsSettingIdHandler = defineHandler({
  param: v.object({
    settingId: v.pipe(v.string(), v.metadata({ examples: ['global_policy_mode'] })),
  }),
  json: v.partial(
    v.object({
      value: v.pipe(
        v.string(),
        v.description('New value of the setting'),
        v.metadata({ examples: ['enforce'] }),
      ),
    }),
  ),
  response: v.object({
    action: v.pipe(v.literal('modifySetting'), v.description('The id of the action')),
    data: v.pipe(
      v.pipe(
        v.looseObject({
          settingId: v.optional(
            v.pipe(
              v.string(),
              v.description('Id and value of the property'),
              v.metadata({ examples: ['value'] }),
            ),
          ),
        }),
        v.check((input) => ['settings'].every((key) => key in input)),
      ),
      v.description('Information about the setting'),
    ),
    id: v.pipe(
      v.string(),
      v.description('Id of the setting'),
      v.metadata({ examples: ['global_policy_mode'] }),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getStatusHandler = defineHandler({})

export const getSystemArchivesArchiveKindHandler = defineHandler({
  param: v.object({
    archiveKind: v.pipe(
      v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
      v.metadata({ examples: ['full'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(
      v.picklist([
        'archiveFull',
        'archiveGroups',
        'archiveRules',
        'archiveDirectives',
        'archiveParameters',
      ]),
      v.description('The kind of the archive'),
      v.metadata({ examples: ['archiveFull'] }),
    ),
    data: v.object({
      full: v.array(
        v.object({
          commiter: v.pipe(v.string(), v.metadata({ examples: ['Rudder system account'] })),
          gitCommit: v.pipe(
            v.string(),
            v.metadata({ examples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'] }),
          ),
          id: v.pipe(v.string(), v.metadata({ examples: ['2019-09-17_16-06-15.255'] })),
        }),
      ),
    }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postSystemArchivesArchiveKindHandler = defineHandler({
  param: v.object({
    archiveKind: v.pipe(
      v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
      v.metadata({ examples: ['full'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(
      v.picklist([
        'archiveFull',
        'archiveGroups',
        'archiveRules',
        'archiveDirectives',
        'archiveParameters',
      ]),
      v.description('The kind of the archive'),
      v.metadata({ examples: ['archiveFull'] }),
    ),
    data: v.object({
      full: v.object({
        commiter: v.pipe(v.string(), v.metadata({ examples: ['Rudder system account'] })),
        gitCommit: v.pipe(
          v.string(),
          v.metadata({ examples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'] }),
        ),
        id: v.pipe(v.string(), v.metadata({ examples: ['2019-09-17_16-06-15.255'] })),
      }),
    }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postSystemArchivesArchiveKindRestoreArchiveRestoreKindHandler = defineHandler({
  param: v.object({
    archiveKind: v.pipe(
      v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
      v.metadata({ examples: ['full'] }),
    ),
    archiveRestoreKind: v.pipe(
      v.picklist(['latestArchive', 'latestCommit', 'archive ID']),
      v.description(
        'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
      ),
      v.metadata({ examples: ['latestCommit'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(
      v.picklist([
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
      ]),
      v.description('The kind of the archive'),
      v.metadata({ examples: ['archirestoreFullLatestCommitveFull'] }),
    ),
    data: v.partial(
      v.object({
        directive: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
        full: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
        groups: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
        parameters: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
        rules: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
      }),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getSystemArchivesArchiveKindZipCommitIdHandler = defineHandler({
  param: v.object({
    archiveKind: v.pipe(
      v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
      v.metadata({ examples: ['full'] }),
    ),
    commitId: v.string(),
  }),
})

export const getSystemHealthcheckHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('getHealthcheckResult'), v.description('The id of the action')),
    data: v.array(CheckSchema),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getSystemInfoHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('getSystemInfo'), v.description('The id of the action')),
    data: v.pipe(
      v.object({
        rudder: v.object({
          'build-time': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2019-03-25T10:11:23Z'] }),
          ),
          'full-version': v.pipe(v.string(), v.metadata({ examples: ['6.0.4'] })),
          'major-version': v.pipe(v.string(), v.metadata({ examples: ['6.0'] })),
        }),
      }),
      v.description('Information about the service'),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postSystemMaintenancePurgeSoftwareHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('purgeSoftware'), v.description('The id of the action')),
    data: v.array(v.pipe(v.string(), v.description('a success message.'))),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postSystemRegeneratePoliciesHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('regeneratePolicies'), v.description('The id of the action')),
    data: v.object({ policies: v.literal('Started') }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postSystemReloadHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('reloadAll'), v.description('The id of the action')),
    data: v.object({ groups: v.literal('Started'), techniques: v.literal('Started') }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postSystemReloadGroupsHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('reloadGroups'), v.description('The id of the action')),
    data: v.object({ groups: v.literal('Started') }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postSystemReloadTechniquesHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('reloadTechniques'), v.description('The id of the action')),
    data: v.object({ techniques: v.literal('Started') }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getSystemStatusHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('getStatus'), v.description('The id of the action')),
    data: v.pipe(
      v.partial(v.object({ global: v.literal('OK') })),
      v.description('Status of the service'),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postSystemUpdatePoliciesHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('updatePolicies'), v.description('The id of the action')),
    data: v.object({ policies: v.literal('Started') }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getTechniquesHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
    data: v.object({ techniques: TechniquesSchema }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const putTechniquesHandler = defineHandler({
  json: TechniquesSchema,
  response: v.object({
    action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
    data: v.object({ techniques: v.object({ technique: EditorTechniqueSchema }) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getTechniquesCategoriesHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
    data: v.object({ techniqueCategories: CategoriesTreeSchema }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postTechniquesReloadHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
    data: v.object({ techniques: TechniquesSchema }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getTechniquesVersionsHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
    data: v.object({ techniques: TechniquesVersionsSchema }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getTechniquesTechniqueIdHandler = defineHandler({
  param: v.object({
    techniqueId: v.pipe(
      v.string(),
      v.description('Technique ID'),
      v.metadata({ examples: ['userManagement'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
    data: v.object({ techniques: v.array(v.object({ JREditorTechnique: EditorTechniqueSchema })) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getTechniquesTechniqueIdDirectivesHandler = defineHandler({
  param: v.object({
    techniqueId: v.pipe(
      v.string(),
      v.description('Technique ID'),
      v.metadata({ examples: ['userManagement'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('listTechniquesDirectives'), v.description('The id of the action')),
    data: v.object({ directives: v.array(DirectiveSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getTechniquesTechniqueIdTechniqueVersionHandler = defineHandler({
  param: v.object({
    techniqueId: v.pipe(
      v.string(),
      v.description('Technique ID'),
      v.metadata({ examples: ['userManagement'] }),
    ),
    techniqueVersion: v.pipe(
      v.string(),
      v.description('Technique version'),
      v.metadata({ examples: ['6.0'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
    data: v.object({ techniques: v.array(v.object({ JREditorTechnique: EditorTechniqueSchema })) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postTechniquesTechniqueIdTechniqueVersionHandler = defineHandler({
  param: v.object({
    techniqueId: v.pipe(
      v.string(),
      v.description('Technique ID'),
      v.metadata({ examples: ['userManagement'] }),
    ),
    techniqueVersion: v.pipe(
      v.string(),
      v.description('Technique version'),
      v.metadata({ examples: ['6.0'] }),
    ),
  }),
  json: TechniquesSchema,
  response: v.object({
    action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
    data: v.object({ techniques: v.object({ technique: EditorTechniqueSchema }) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const deleteTechniquesTechniqueIdTechniqueVersionHandler = defineHandler({
  param: v.object({
    techniqueId: v.pipe(
      v.string(),
      v.description('Technique ID'),
      v.metadata({ examples: ['userManagement'] }),
    ),
    techniqueVersion: v.pipe(
      v.string(),
      v.description('Technique version'),
      v.metadata({ examples: ['6.0'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
    data: v.pipe(
      v.looseObject({
        techniques: v.optional(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('Deleted technique ID'),
              v.metadata({ examples: ['foo'] }),
            ),
            version: v.pipe(
              v.string(),
              v.description('Deleted technique version'),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
      }),
      v.check((input) => ['resources'].every((key) => key in input)),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getTechniquesTechniqueIdTechniqueVersionDirectivesHandler = defineHandler({
  param: v.object({
    techniqueId: v.pipe(
      v.string(),
      v.description('Technique ID'),
      v.metadata({ examples: ['userManagement'] }),
    ),
    techniqueVersion: v.pipe(
      v.string(),
      v.description('Technique version'),
      v.metadata({ examples: ['6.0'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('listTechniqueDirectives'), v.description('The id of the action')),
    data: v.object({ directives: v.array(DirectiveSchema) }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getTechniquesTechniqueIdTechniqueVersionResourcesHandler = defineHandler({
  param: v.object({
    techniqueId: v.pipe(
      v.string(),
      v.description('Technique ID'),
      v.metadata({ examples: ['userManagement'] }),
    ),
    techniqueVersion: v.pipe(
      v.string(),
      v.description('Technique version'),
      v.metadata({ examples: ['6.0'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
    data: v.object({ resources: TechniquesResourcesSchema }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getTechniquesTechniqueIdTechniqueVersionRevisionsHandler = defineHandler({
  param: v.object({
    techniqueId: v.pipe(
      v.string(),
      v.description('Technique ID'),
      v.metadata({ examples: ['userManagement'] }),
    ),
    techniqueVersion: v.pipe(
      v.string(),
      v.description('Technique version'),
      v.metadata({ examples: ['6.0'] }),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('listTechniques'), v.description('The id of the action')),
    data: v.object({ techniques: TechniquesRevisionsSchema }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postUsermanagementHandler = defineHandler({
  json: UsersSchema,
  response: v.object({
    action: v.pipe(v.literal('addUser'), v.description('The id of the action')),
    data: v.object({
      addedUser: v.partial(
        v.object({
          password: v.pipe(
            v.string(),
            v.description(
              'this password will be hashed for you if the `isPreHashed` is set on false',
            ),
            v.metadata({ examples: ['passwdWillBeStoredHashed'] }),
          ),
          role: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
            v.description("defined user's permissions"),
          ),
          username: v.pipe(v.string(), v.metadata({ examples: ['John Doe'] })),
        }),
      ),
    }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getUsermanagementRolesHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('getRole'), v.description('The id of the action')),
    data: v.array(
      v.object({
        id: v.pipe(
          v.picklist(['inventory', 'compliance', 'administrator', 'etc']),
          v.description('Name of the role'),
        ),
        rights: v.pipe(
          v.array(v.picklist(['node_read', 'userAccount_all'])),
          v.description("Role's rights"),
        ),
      }),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postUsermanagementUpdateUsernameHandler = defineHandler({
  param: v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] })) }),
  json: UsersSchema,
  response: v.object({
    action: v.pipe(v.literal('updateUser'), v.description('The id of the action')),
    data: v.object({
      updatedUser: v.object({
        password: v.pipe(
          v.string(),
          v.description('New password given'),
          v.metadata({ examples: ['Titi'] }),
        ),
        role: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
          v.description("defined user's permissions"),
        ),
        username: v.pipe(
          v.string(),
          v.description('New Username'),
          v.metadata({ examples: ['Titi'] }),
        ),
      }),
    }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getUsermanagementUsersHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('getUserInfo'), v.description('The id of the action')),
    data: v.object({
      digest: v.picklist(['BCRYPT', 'SHA512', 'SHA256', 'SHA1', 'MD5']),
      users: v.array(UsersSchema),
    }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getUsermanagementUsersReloadHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('reloadUserConf'), v.description('The id of the action')),
    data: v.object({
      reload: v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['Done'] })) }),
    }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const deleteUsermanagementUsernameHandler = defineHandler({
  param: v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] })) }),
  response: v.object({
    action: v.pipe(v.literal('deleteUser'), v.description('The id of the action')),
    data: v.object({
      deletedUser: v.object({
        username: v.pipe(
          v.string(),
          v.description('Username of the deleted user'),
          v.metadata({ examples: ['Toto'] }),
        ),
      }),
    }),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const getUsersHandler = defineHandler({
  response: v.object({
    action: v.pipe(v.literal('listUsers'), v.description('The id of the action')),
    data: v.array(ValidatedUserSchema),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const postValidatedUsersHandler = defineHandler({
  json: v.object({
    validatedUsers: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['John Do'] }))),
      v.description('list of user to put in validated list'),
    ),
  }),
  response: v.object({
    action: v.pipe(v.literal('addUser'), v.description('The id of the action')),
    data: ValidatedUserSchema,
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})

export const deleteValidatedUsersUsernameHandler = defineHandler({
  param: v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] })) }),
  response: v.object({
    action: v.pipe(v.literal('listUsers'), v.description('The id of the action')),
    data: v.pipe(
      v.string(),
      v.description('the user removed from validated list'),
      v.metadata({ examples: ['John Do'] }),
    ),
    result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
  }),
})
