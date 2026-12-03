import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AgentKeySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'agent-key' }),
)

export type AgentKey = v.InferOutput<typeof AgentKeySchema>

export const ApiEndpointsSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'api-endpoints' }),
)

export type ApiEndpoints = v.InferOutput<typeof ApiEndpointsSchema>

export const ApiVersionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'api-version' }),
)

export type ApiVersion = v.InferOutput<typeof ApiVersionSchema>

export const ApiVersionsSchema = v.pipe(
  v.partial(
    v.object({
      all: v.pipe(v.array(ApiVersionSchema), v.description('List of API version and status')),
      latest: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Latest API version available'),
        v.metadata({ examples: [12] }),
      ),
    }),
  ),
  v.metadata({ ref: 'api-versions' }),
)

export type ApiVersions = v.InferOutput<typeof ApiVersionsSchema>

export const ColorSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'color' }),
)

export type Color = v.InferOutput<typeof ColorSchema>

export const LogoSchema = v.pipe(
  v.object({
    enable: v.pipe(v.boolean(), v.description('Whether the wide logo is displayed or not')),
  }),
  v.metadata({ ref: 'logo' }),
)

export type Logo = v.InferOutput<typeof LogoSchema>

export const BrandingConfSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'branding-conf' }),
)

export type BrandingConf = v.InferOutput<typeof BrandingConfSchema>

type CategoryType = { id: string; name: string; path: string; subcategories: CategoryType[] }

export const CategorySchema: v.GenericSchema<CategoryType> = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'category' }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const CategoriesTreeSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Category ID'), v.metadata({ examples: ['/'] })),
    name: v.pipe(v.string(), v.description("Category's name"), v.metadata({ examples: ['/'] })),
    path: v.pipe(v.string(), v.description("Category's path"), v.metadata({ examples: [''] })),
    subcategories: v.pipe(v.array(CategorySchema), v.description('List of sub categories')),
  }),
  v.metadata({ ref: 'categories-tree' }),
)

export type CategoriesTree = v.InferOutput<typeof CategoriesTreeSchema>

export const ChangeRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'change-request' }),
)

export type ChangeRequest = v.InferOutput<typeof ChangeRequestSchema>

export const CheckSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'check' }),
)

export type Check = v.InferOutput<typeof CheckSchema>

export const CveCheckSchema = v.pipe(
  v.partial(
    v.object({
      cveId: v.pipe(
        v.string(),
        v.description('CVE id'),
        v.metadata({ examples: ['CVE-2019-5953'] }),
      ),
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
  ),
  v.metadata({ ref: 'cveCheck' }),
)

export type CveCheck = v.InferOutput<typeof CveCheckSchema>

export const CveDetailsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'cveDetails' }),
)

export type CveDetails = v.InferOutput<typeof CveDetailsSchema>

export const DatasourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'datasource' }),
)

export type Datasource = v.InferOutput<typeof DatasourceSchema>

export const DirectiveSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'directive' }),
)

export type Directive = v.InferOutput<typeof DirectiveSchema>

export const DirectiveNewSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'directive-new' }),
)

export type DirectiveNew = v.InferOutput<typeof DirectiveNewSchema>

export const TechniqueMethodCallSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'techniqueMethodCall' }),
)

export type TechniqueMethodCall = v.InferOutput<typeof TechniqueMethodCallSchema>

type TechniqueBlockType = {
  calls?: (v.InferOutput<typeof TechniqueMethodCallSchema> | TechniqueBlockType)[] | undefined
  component?: string | undefined
  condition?: string | undefined
  id?: string | undefined
  reportingLogic?: { type?: string | undefined; value?: string | undefined } | undefined
}

export const TechniqueBlockSchema: v.GenericSchema<TechniqueBlockType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'techniqueBlock' }),
)

export type TechniqueBlock = v.InferOutput<typeof TechniqueBlockSchema>

export const TechniqueParameterSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'techniqueParameter' }),
)

export type TechniqueParameter = v.InferOutput<typeof TechniqueParameterSchema>

export const TechniqueResourceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'techniqueResource' }),
)

export type TechniqueResource = v.InferOutput<typeof TechniqueResourceSchema>

export const EditorTechniqueSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'editorTechnique' }),
)

export type EditorTechnique = v.InferOutput<typeof EditorTechniqueSchema>

export const GroupSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupCategorySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'group-category' }),
)

export type GroupCategory = v.InferOutput<typeof GroupCategorySchema>

export const GroupCategoryUpdateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'group-category-update' }),
)

export type GroupCategoryUpdate = v.InferOutput<typeof GroupCategoryUpdateSchema>

export const GroupNewSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'group-new' }),
)

export type GroupNew = v.InferOutput<typeof GroupNewSchema>

export const GroupUpdateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'group-update' }),
)

export type GroupUpdate = v.InferOutput<typeof GroupUpdateSchema>

export const MethodParameterSchema = v.pipe(
  v.object({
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
    name: v.pipe(
      v.string(),
      v.description('Parameter name'),
      v.metadata({ examples: ['package'] }),
    ),
    typ: v.pipe(
      v.string(),
      v.description(
        'Type of the parameter, probably just a string for now, but can be a dsc "HereString"',
      ),
      v.metadata({ examples: ['test'] }),
    ),
  }),
  v.metadata({ ref: 'methodParameter' }),
)

export type MethodParameter = v.InferOutput<typeof MethodParameterSchema>

export const MethodsSchema = v.pipe(
  v.pipe(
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
              v.description(
                'Information notice about the deprecation, especially how to replace it',
              ),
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
  ),
  v.metadata({ ref: 'methods' }),
)

export type Methods = v.InferOutput<typeof MethodsSchema>

export const OsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'os' }),
)

export type Os = v.InferOutput<typeof OsSchema>

export const TimezoneSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'timezone' }),
)

export type Timezone = v.InferOutput<typeof TimezoneSchema>

export const NodeAddSchema = v.pipe(
  v.array(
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
      status: v.pipe(
        v.picklist(['accepted', 'pending']),
        v.description('Target status of the node'),
      ),
      timezone: v.optional(TimezoneSchema),
    }),
  ),
  v.metadata({ ref: 'node-add' }),
)

export type NodeAdd = v.InferOutput<typeof NodeAddSchema>

export const NodeFullSchema = v.pipe(
  v.object({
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
        v.description(
          'Rudder policy mode for the node (`default` follows the global configuration)',
        ),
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
          name: v.pipe(
            v.string(),
            v.description('Timezone name'),
            v.metadata({ examples: ['UTC'] }),
          ),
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
  }),
  v.metadata({ ref: 'node-full' }),
)

export type NodeFull = v.InferOutput<typeof NodeFullSchema>

export const NodeInheritedPropertiesSchema = v.pipe(
  v.object({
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
                    v.description(
                      "The kind of object from which the property's value is inherited",
                    ),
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
  }),
  v.metadata({ ref: 'node-inherited-properties' }),
)

export type NodeInheritedProperties = v.InferOutput<typeof NodeInheritedPropertiesSchema>

export const NodeSettingsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'node-settings' }),
)

export type NodeSettings = v.InferOutput<typeof NodeSettingsSchema>

export const ParameterSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Description of the parameter'),
        v.metadata({
          examples: ['Default inform message put in footer of managed files by Rudder'],
        }),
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
  }),
  v.metadata({ ref: 'parameter' }),
)

export type Parameter = v.InferOutput<typeof ParameterSchema>

export const RuleTargetSchema = v.pipe(
  v.pipe(
    v.picklist([
      'special:all',
      'special:all_exceptPolicyServers',
      'special:all_policyServers',
      'policyServer:${policyServerId}',
      'group:${nodeGroupId}',
    ]),
    v.description('Node and special groups targeted by that rule'),
    v.metadata({ examples: ['policyServer:root'] }),
  ),
  v.metadata({ ref: 'rule-target' }),
)

export type RuleTarget = v.InferOutput<typeof RuleTargetSchema>

export const RuleTargetsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'rule-targets' }),
)

export type RuleTargets = v.InferOutput<typeof RuleTargetsSchema>

export const RuleSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'rule' }),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const RuleCategorySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'rule-category' }),
)

export type RuleCategory = v.InferOutput<typeof RuleCategorySchema>

export const RuleCategoryUpdateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'rule-category-update' }),
)

export type RuleCategoryUpdate = v.InferOutput<typeof RuleCategoryUpdateSchema>

export const RuleNewSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'rule-new' }),
)

export type RuleNew = v.InferOutput<typeof RuleNewSchema>

export const RuleWithCategorySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'rule-with-category' }),
)

export type RuleWithCategory = v.InferOutput<typeof RuleWithCategorySchema>

export const SecretsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'secrets' }),
)

export type Secrets = v.InferOutput<typeof SecretsSchema>

export const TechniquesSchema = v.pipe(
  v.array(EditorTechniqueSchema),
  v.metadata({ ref: 'techniques' }),
)

export type Techniques = v.InferOutput<typeof TechniquesSchema>

export const TechniquesResourcesSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'techniques-resources' }),
)

export type TechniquesResources = v.InferOutput<typeof TechniquesResourcesSchema>

export const TechniquesRevisionsSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'techniques-revisions' }),
)

export type TechniquesRevisions = v.InferOutput<typeof TechniquesRevisionsSchema>

export const TechniquesVersionsSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'techniques-versions' }),
)

export type TechniquesVersions = v.InferOutput<typeof TechniquesVersionsSchema>

export const UsersSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'users' }),
)

export type Users = v.InferOutput<typeof UsersSchema>

export const ValidatedUserSchema = v.pipe(
  v.pipe(
    v.object({
      isValidated: v.pipe(
        v.boolean(),
        v.description("whether the user's actions generate chanque-request or not"),
      ),
      userExists: v.pipe(v.boolean(), v.description('whether the user exists in file or not')),
      username: v.pipe(v.string(), v.metadata({ examples: ['John Do'] })),
    }),
    v.description('list of users with their workflow settings'),
  ),
  v.metadata({ ref: 'validated-user' }),
)

export type ValidatedUser = v.InferOutput<typeof ValidatedUserSchema>

export const ArchiveKindParamsSchema = resolver(
  v.pipe(
    v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
    v.metadata({ examples: ['full'] }),
  ),
)
export const ChangeRequestIdParamsSchema = resolver(
  v.pipe(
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
)
export const ComplianceLevelParamsSchema = resolver(
  v.pipe(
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
)
export const CompliancePercentPrecisionParamsSchema = resolver(
  v.pipe(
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
)
export const DatasourceIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
)
export const DirectiveIdParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  ),
)
export const GroupCategoryIdParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Group category id'),
    v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
  ),
)
export const GroupIdParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  ),
)
export const IncludeParamsSchema = resolver(
  v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['minimal'] })),
)
export const NodeCompositionParamsSchema = resolver(
  v.pipe(v.optional(v.picklist(['and', 'or']), 'and'), v.metadata({ examples: ['and'] })),
)
export const NodeDeleteModeParamsSchema = resolver(
  v.pipe(v.optional(v.picklist(['move', 'erase']), 'move'), v.metadata({ examples: ['move'] })),
)
export const NodeIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })),
)
export const NodeIdsParamsSchema = resolver(
  v.pipe(
    v.optional(v.string(), 'default'),
    v.metadata({ examples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'] }),
  ),
)
export const NodeSelectParamsSchema = resolver(v.optional(v.string(), 'node'))
export const ParameterIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['rudder_file_edit_header'] })),
)
export const RuleCategoryIdParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Rule category id'),
    v.metadata({ examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
  ),
)
export const RuleIdParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  ),
)
export const SecretNameParamsSchema = resolver(v.string())
export const SettingAllowedNetworksParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })),
)
export const SettingIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['global_policy_mode'] })),
)
export const TechniqueIdParamsSchema = resolver(
  v.pipe(v.string(), v.description('Technique ID'), v.metadata({ examples: ['userManagement'] })),
)
export const TechniqueVersionParamsSchema = resolver(
  v.pipe(v.string(), v.description('Technique version'), v.metadata({ examples: ['6.0'] })),
)
export const UsernameParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] })),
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
        v.pipe(
          v.string(),
          v.metadata({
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
