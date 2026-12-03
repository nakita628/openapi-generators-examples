import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AgentKeySchema = z
  .object({
    status: z
      .enum(['certified', 'undefined'])
      .meta({
        description:
          'Certification status of the security token (reset to `undefined` to trust a new certificate). If `certified`, inventory signature check will be enforced',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Certificate (or public key for <6.0 agents) used by the agent. Be careful write a "\\n" after header line and before footer line, JSON does not keep formatting in string.',
        examples: ['-----BEGIN CERTIFICATE-----\nMIIFqDCC[...]3tALNn\n-----END CERTIFICATE-----'],
      }),
  })
  .meta({ description: 'Information about agent key or certificate' })
  .meta({ ref: 'agent-key' })

export type AgentKey = z.infer<typeof AgentKeySchema>

export const ApiEndpointsSchema = z
  .array(
    z
      .object({
        endpointName: z
          .string()
          .meta({ description: 'The endpoint name for key and its description for value' })
          .exactOptional(),
        httpVerb: z.any().exactOptional(),
      })
      .meta({
        description:
          'objects with two fields, the first one has the endpoint name as key and its description as value, the second one has HTTP verb to use (GET, POST PUT, DELETE) as key and the supported version an API path for value.',
        examples: [
          "{ 'listAcceptedNodes': 'List all accepted nodes with configurable details level', 'GET': '[8,9,10,11,12,13] /nodes' }",
        ],
      }),
  )
  .meta({ ref: 'api-endpoints' })

export type ApiEndpoints = z.infer<typeof ApiEndpointsSchema>

export const ApiVersionSchema = z
  .object({
    all: z
      .array(
        z.object({
          status: z
            .any()
            .meta({
              description: 'Status of the API, either maintained or deprecated',
              examples: ['maintained'],
            }),
          version: z.int().meta({ description: 'API Version', examples: [12] }),
        }),
      )
      .meta({ description: 'List of API version and status' })
      .exactOptional(),
    latest: z
      .int()
      .meta({ description: 'Latest API version available', examples: [12] })
      .exactOptional(),
  })
  .meta({ ref: 'api-version' })

export type ApiVersion = z.infer<typeof ApiVersionSchema>

export const ApiVersionsSchema = z
  .object({
    all: z
      .array(ApiVersionSchema)
      .meta({ description: 'List of API version and status' })
      .exactOptional(),
    latest: z
      .int()
      .meta({ description: 'Latest API version available', examples: [12] })
      .exactOptional(),
  })
  .meta({ ref: 'api-versions' })

export type ApiVersions = z.infer<typeof ApiVersionsSchema>

export const ColorSchema = z
  .object({
    alpha: z
      .number()
      .min(0)
      .max(1)
      .meta({ description: 'percentage of opacity', examples: [0.5] }),
    blue: z
      .number()
      .min(0)
      .max(1)
      .meta({ description: 'percentage of blue component', examples: [0.235] }),
    green: z
      .number()
      .min(0)
      .max(1)
      .meta({ description: 'percentage of green component', examples: [0.01] }),
    red: z
      .number()
      .min(0)
      .max(1)
      .meta({ description: 'percentage of red component', examples: [0.2] }),
  })
  .meta({ ref: 'color' })

export type Color = z.infer<typeof ColorSchema>

export const LogoSchema = z
  .object({
    enable: z.boolean().meta({ description: 'Whether the wide logo is displayed or not' }),
  })
  .meta({ ref: 'logo' })

export type Logo = z.infer<typeof LogoSchema>

export const BrandingConfSchema = z
  .object({
    barColor: ColorSchema,
    displayBar: z.boolean().meta({ description: 'Whether header bar is displayed or not' }),
    displayBarLogin: z
      .boolean()
      .meta({ description: 'Whether header bar is displayed in login page or not' }),
    displayLabel: z
      .boolean()
      .meta({ description: "Whether header bar's label is displayed or not" }),
    displayMotd: z
      .boolean()
      .meta({ description: 'Whether the message of the day is displayed in login page or not' }),
    labelColor: ColorSchema,
    labelText: z
      .string()
      .meta({ description: "The header bar's label title", examples: ['Production'] }),
    motd: z
      .string()
      .meta({
        description: 'Message of the day in login page',
        examples: ['Welcome, please sign in:'],
      }),
    smallLogo: LogoSchema,
    wideLogo: LogoSchema,
  })
  .meta({ ref: 'branding-conf' })

export type BrandingConf = z.infer<typeof BrandingConfSchema>

type CategoryType = { id: string; name: string; path: string; subcategories: CategoryType[] }

export const CategorySchema: z.ZodType<CategoryType> = z
  .object({
    id: z.string().meta({ description: 'Category ID', examples: ['systemManagement'] }),
    name: z.string().meta({ description: "Category's name", examples: ['User Techniques'] }),
    path: z
      .string()
      .meta({ description: "category's path", examples: ['systemSettings/systemManagement'] }),
    subcategories: z
      .array(z.lazy(() => CategorySchema))
      .meta({ description: 'List of sub categories', examples: [[]] }),
  })
  .meta({ ref: 'category' })

export type Category = z.infer<typeof CategorySchema>

export const CategoriesTreeSchema = z
  .object({
    id: z.string().meta({ description: 'Category ID', examples: ['/'] }),
    name: z.string().meta({ description: "Category's name", examples: ['/'] }),
    path: z.string().meta({ description: "Category's path", examples: [''] }),
    subcategories: z.array(CategorySchema).meta({ description: 'List of sub categories' }),
  })
  .meta({ ref: 'categories-tree' })

export type CategoriesTree = z.infer<typeof CategoriesTreeSchema>

export const ChangeRequestSchema = z
  .object({
    acceptable: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    changes: z
      .object({
        rules: z
          .array(
            z.object({
              action: z
                .string()
                .meta({ examples: ['modify Rule'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    'created by': z
      .string()
      .meta({ examples: ['Matthieu C.'] })
      .exactOptional(),
    description: z.string().exactOptional(),
    id: z
      .int()
      .meta({ examples: [42] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Remove unused security policy'] })
      .exactOptional(),
    status: z
      .enum(['Deployed', 'Pending deployment', 'Cancelled', 'Pending validation', 'Open'])
      .exactOptional(),
  })
  .meta({ description: 'Content of the change request' })
  .meta({ ref: 'change-request' })

export type ChangeRequest = z.infer<typeof ChangeRequestSchema>

export const CheckSchema = z
  .object({
    msg: z
      .string()
      .meta({ description: 'Message about the check', examples: ['Only 2GB of RAM left'] }),
    name: z.string().meta({ description: 'Name of the check', examples: ['RAM available'] }),
    status: z
      .enum(['Critical', 'Warning', 'Ok'])
      .meta({ description: 'The severity status of the check' }),
  })
  .meta({ ref: 'check' })

export type Check = z.infer<typeof CheckSchema>

export const CveCheckSchema = z
  .object({
    cveId: z
      .string()
      .meta({ description: 'CVE id', examples: ['CVE-2019-5953'] })
      .exactOptional(),
    nodes: z
      .array(z.string().meta({ description: 'Node id' }))
      .meta({ description: 'Id of Nodes affected by this CVE' })
      .exactOptional(),
    packages: z
      .array(
        z
          .object({
            name: z
              .string()
              .meta({ description: 'Name of the package affected', examples: ['libssh2-1'] })
              .exactOptional(),
            version: z
              .string()
              .meta({ description: 'Version of the package affected', examples: ['1.7.0-1'] })
              .exactOptional(),
          })
          .meta({ description: 'Packages affected by this CVE' }),
      )
      .meta({ description: 'packages affected by this CVE' })
      .exactOptional(),
  })
  .meta({ ref: 'cveCheck' })

export type CveCheck = z.infer<typeof CveCheckSchema>

export const CveDetailsSchema = z
  .object({
    cvssv2: z
      .object({
        baseScore: z.int().meta({ description: 'CVSS V2 base score' }).exactOptional(),
        vector: z.string().meta({ description: 'CVSS V2 vector' }).exactOptional(),
      })
      .meta({ description: 'CVSS V2 of the CVE' })
      .exactOptional(),
    cvssv3: z
      .object({
        baseScore: z
          .number()
          .meta({ description: 'CVSS V3 base score', examples: [9.8] })
          .exactOptional(),
        baseSeverity: z
          .enum(['critical', 'high', 'medium', 'low', 'none'])
          .meta({ description: 'CVSS V3 Severity' })
          .exactOptional(),
        vector: z
          .string()
          .meta({
            description: 'CVSS V3 vector',
            examples: ['CVSS:3.0/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H'],
          })
          .exactOptional(),
      })
      .meta({ description: 'CVSS V3 of the CVE' })
      .exactOptional(),
    cweIds: z
      .array(z.string().meta({ description: 'id of a CWE', examples: ['CWE-119'] }))
      .meta({ description: 'List of CWE (Common Weakness Enumeration) of the CVE' })
      .exactOptional(),
    description: z.iso
      .date()
      .meta({
        description: 'CVE Description',
        examples: [
          'Buffer overflow in GNU Wget 1.20.1 and earlier allows remote attackers to cause a denial-of-service (DoS) or may execute an arbitrary code via unspecified vectors.',
        ],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'CVE id', examples: ['CVE-2019-5953'] })
      .exactOptional(),
    lastModifiedDate: z.iso
      .date()
      .meta({ description: 'last Date the CVE was modified', examples: ['2019-07-03 01:15:00+02'] })
      .exactOptional(),
    publishedDate: z.iso
      .date()
      .meta({ description: 'Date the CVE was published', examples: ['2019-05-17 18:29:00+02'] })
      .exactOptional(),
  })
  .meta({ ref: 'cveDetails' })

export type CveDetails = z.infer<typeof CveDetailsSchema>

export const DatasourceSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Description of the goal of the data source to create.',
        examples: ['Synchronize example data from the CMDB'],
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Enable or disable data source.', examples: [true] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Unique identifier of the data source to create.',
        examples: ['test-data-source'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The human readable name of the data source to create.',
        examples: ['Test data source'],
      })
      .exactOptional(),
    runParameters: z
      .object({
        onGeneration: z
          .boolean()
          .meta({
            description: 'Trigger a fetch at the beginning of a policy generation',
            examples: [true],
          })
          .exactOptional(),
        onNewNode: z
          .boolean()
          .meta({
            description: 'Trigger a fetch when a new node is accepted, for that node',
            examples: [true],
          })
          .exactOptional(),
        schedule: z
          .object({
            type: z
              .enum(['scheduled', 'notscheduled'])
              .meta({
                description: '`scheduled` enables periodic update, `notscheduled` disables them',
                examples: ['scheduled'],
              })
              .exactOptional(),
          })
          .meta({ description: 'Configure if data source should be fetch periodically' })
          .exactOptional(),
      })
      .meta({
        description:
          'Parameters to configure when the data source is fetched to update node properties.',
      })
      .exactOptional(),
    type: z
      .object({
        name: z
          .literal('HTTP')
          .meta({ description: 'Data source type name', examples: ['HTTP'] })
          .exactOptional(),
        parameters: z
          .object({
            checkSsl: z
              .boolean()
              .meta({
                description:
                  'Check SSL certificate validity for https. Must be set to false for self-signed certificate',
                examples: [true],
              })
              .exactOptional(),
            headers: z
              .array(
                z.object({
                  name: z
                    .string()
                    .meta({ description: 'Name of the header', examples: ['X-API-Key'] })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ description: 'Value of the header', examples: ['05ce8e3d9df6'] })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Represent HTTP headers for the query. Rudder expansion available.',
              })
              .exactOptional(),
            path: z
              .string()
              .meta({
                description:
                  'JSON path (as defined in [the specification](https://github.com/jayway/JsonPath/), without the leading `$.`) to find the interesting sub-json or string/number/boolean value in the answer. Let empty to use the whole answer as value.',
              })
              .exactOptional(),
            requestMethod: z
              .enum(['GET', 'POST'])
              .meta({ description: 'HTTP method to use to contact the URL.', examples: ['GET'] })
              .exactOptional(),
            requestMode: z
              .object({
                name: z
                  .literal('byNode')
                  .meta({ description: 'Node by node strategy', examples: ['byNode'] })
                  .exactOptional(),
              })
              .meta({ description: 'Configure the strategy used to query the HTTP data source.' })
              .exactOptional(),
            requestTimeout: z
              .int()
              .meta({ description: 'Timeout in seconds for each HTTP request', examples: [10] })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description: 'URL to contact. Rudder expansion available.',
                examples: ['http://jsonplaceholder.typicode.com/users/1'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'You can use Rudder variable expansion (`${rudder.node`, `${node.properties...}`)',
          })
          .exactOptional(),
      })
      .meta({ description: 'Define and configure data source type.' })
      .exactOptional(),
    updateTimeout: z
      .int()
      .meta({
        description:
          'Duration in seconds before aborting data source update. The main goal is to prevent never ending requests. If a periodicity if configured, you should set that timeout at a lower value.',
        examples: [30],
      })
      .exactOptional(),
  })
  .meta({ ref: 'datasource' })

export type Datasource = z.infer<typeof DatasourceSchema>

export const DirectiveSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description: 'Human readable name of the directive',
        examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Is the directive enabled', examples: [true] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ description: 'Directive id', examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] })
      .exactOptional(),
    longDescription: z
      .string()
      .meta({
        description: 'Description of the technique (rendered as markdown)',
        examples: ['# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)'],
      })
      .exactOptional(),
    parameters: z
      .object({})
      .meta({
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
      })
      .exactOptional(),
    policyMode: z
      .enum(['enforce', 'audit'])
      .meta({ description: 'Policy mode of the directive', examples: ['audit'] })
      .exactOptional(),
    priority: z
      .int()
      .min(0)
      .max(10)
      .meta({ description: 'Directive priority. `0` has highest priority.', examples: [5] })
      .exactOptional(),
    shortDescription: z
      .string()
      .meta({
        description: 'One line directive description',
        examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
      })
      .exactOptional(),
    system: z
      .boolean()
      .meta({ description: 'If true it is an internal Rudder directive', examples: [false] })
      .exactOptional(),
    tags: z
      .array(
        z
          .object({
            name: z
              .string()
              .meta({ description: 'Value of the `name` key', examples: ['value'] })
              .exactOptional(),
          })
          .meta({ examples: [{ customer: 'MyCompany' }] }),
      )
      .exactOptional(),
    techniqueName: z
      .string()
      .meta({ description: 'Directive id', examples: ['userManagement'] })
      .exactOptional(),
    techniqueVersion: z
      .string()
      .meta({ description: 'Directive id', examples: ['8.0'] })
      .exactOptional(),
  })
  .meta({ ref: 'directive' })

export type Directive = z.infer<typeof DirectiveSchema>

export const DirectiveNewSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description: 'Human readable name of the directive',
        examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Is the directive enabled', examples: [true] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ description: 'Directive id', examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'] })
      .exactOptional(),
    longDescription: z
      .string()
      .meta({
        description: 'Description of the technique (rendered as markdown)',
        examples: ['# Documentation\n* [Ticket link](https://tickets.example.com/issues/3456)'],
      })
      .exactOptional(),
    parameters: z
      .object({})
      .meta({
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
      })
      .exactOptional(),
    priority: z
      .int()
      .min(0)
      .max(10)
      .meta({ description: 'Directive priority. `0` has highest priority.', examples: [5] })
      .exactOptional(),
    shortDescription: z
      .string()
      .meta({
        description: 'One line directive description',
        examples: ['91252ea2-feb2-412d-8599-c6945fee02c4'],
      })
      .exactOptional(),
    source: z
      .uuid()
      .meta({
        description:
          'The id of the directive the clone will be based onto. If this parameter if provided,  the new directive will be a clone of this source. Other value will override values from the source.',
        examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
      })
      .exactOptional(),
    system: z
      .boolean()
      .meta({ description: 'If true it is an internal Rudder directive', examples: [false] })
      .exactOptional(),
    tags: z
      .array(
        z
          .object({
            name: z
              .string()
              .meta({ description: 'Value of the `name` key', examples: ['value'] })
              .exactOptional(),
          })
          .meta({ examples: [{ customer: 'MyCompany' }] }),
      )
      .exactOptional(),
    techniqueName: z
      .string()
      .meta({ description: 'Directive id', examples: ['userManagement'] })
      .exactOptional(),
    techniqueVersion: z
      .string()
      .meta({ description: 'Directive id', examples: ['8.0'] })
      .exactOptional(),
  })
  .meta({ ref: 'directive-new' })

export type DirectiveNew = z.infer<typeof DirectiveNewSchema>

export const TechniqueMethodCallSchema = z
  .object({
    component: z
      .string()
      .meta({
        description:
          'Component is used in reporting to identify this method call. You can see it as a name',
        examples: ['Install apache2'],
      })
      .exactOptional(),
    condition: z
      .string()
      .meta({
        description: 'Condition to run this method.',
        examples: ['linux.package_present_vim_repaired'],
      })
      .exactOptional(),
    disableReporting: z
      .boolean()
      .meta({ description: 'Should the reporting of this method be disabled', examples: [true] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Method call id', examples: ['6a8de98f-7829-4c1b-b4e7-b9387f27f279'] })
      .exactOptional(),
    method: z
      .string()
      .meta({ description: 'Id of the method called', examples: ['package_present'] })
      .exactOptional(),
    parameters: z
      .array(
        z.object({
          name: z
            .string()
            .meta({ description: 'Parameter name', examples: ['package'] })
            .exactOptional(),
          value: z
            .string()
            .meta({ description: 'Parameter value', examples: ['apache2'] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Parameters for this method call' })
      .exactOptional(),
  })
  .meta({ ref: 'techniqueMethodCall' })

export type TechniqueMethodCall = z.infer<typeof TechniqueMethodCallSchema>

type TechniqueBlockType = {
  calls?: (z.infer<typeof TechniqueMethodCallSchema> | TechniqueBlockType)[]
  component?: string
  condition?: string
  id?: string
  reportingLogic?: { type?: string; value?: string }
}

export const TechniqueBlockSchema: z.ZodType<TechniqueBlockType> = z
  .object({
    calls: z
      .array(z.xor([TechniqueMethodCallSchema, z.lazy(() => TechniqueBlockSchema)]))
      .meta({ description: 'Method and blocks contained by this block', examples: [[]] })
      .exactOptional(),
    component: z
      .string()
      .meta({
        description:
          'Component is used in reporting to identify this method call. You can see it as a name',
        examples: ['Install my app'],
      })
      .exactOptional(),
    condition: z
      .string()
      .meta({
        description: 'Condition to run this method.',
        examples: ['linux.package_present_vim_repaired'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Method call id', examples: ['6a8de98f-7829-4c1b-b4e7-b9387f27f279'] })
      .exactOptional(),
    reportingLogic: z
      .object({
        type: z
          .string()
          .meta({ description: 'kind of reporting logic', examples: ['worst'] })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description: 'reporting value used for some reporting logic (ie focus)',
            examples: ['id/name of a component'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'techniqueBlock' })

export type TechniqueBlock = z.infer<typeof TechniqueBlockSchema>

export const TechniqueParameterSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'description of this parameter',
        examples: ['Name of a package to install'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'parameter id', examples: ['6a8de98f-7829-4c1b-b4e7-b9387f27f279'] })
      .exactOptional(),
    mayBeEmpty: z
      .boolean()
      .meta({
        description: 'May the value given when creating a directive be empty',
        examples: [true],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Parameter name', examples: ['Package to install'] })
      .exactOptional(),
  })
  .meta({ ref: 'techniqueParameter' })

export type TechniqueParameter = z.infer<typeof TechniqueParameterSchema>

export const TechniqueResourceSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'resource name. this is the relative path to the resource',
        examples: ['conf/my/app/new'],
      })
      .exactOptional(),
    state: z
      .string()
      .meta({
        description:
          'State of the resource file. it can be a value between new, modified, deleted, untouched',
        examples: ['modified'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'techniqueResource' })

export type TechniqueResource = z.infer<typeof TechniqueResourceSchema>

export const EditorTechniqueSchema = z
  .object({
    calls: z
      .array(z.xor([TechniqueMethodCallSchema, TechniqueBlockSchema]))
      .meta({ description: 'Method and blocks contained by this technique' })
      .exactOptional(),
    category: z
      .string()
      .meta({ description: 'category of this technique', examples: ['user_techniques'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'description of this technique',
        examples: ['This techniques apply generic security policies'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Technique id', examples: ['security-policy'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Technique name', examples: ['Security Policy'] })
      .exactOptional(),
    parameters: z
      .array(TechniqueParameterSchema)
      .meta({ description: 'Parameters for this technique' })
      .exactOptional(),
    resources: z
      .array(TechniqueResourceSchema)
      .meta({ description: 'Resources for this technique' })
      .exactOptional(),
    source: z
      .string()
      .meta({ description: 'Source of the technique, always editor here', examples: ['editor'] })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'version of this technique', examples: ['1.0'] })
      .exactOptional(),
  })
  .meta({ ref: 'editorTechnique' })

export type EditorTechnique = z.infer<typeof EditorTechniqueSchema>

export const GroupSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Group description', examples: ['Documentation for the group'] })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Name of the group', examples: ['Ubuntu 18.04 nodes'] })
      .exactOptional(),
    dynamic: z
      .boolean()
      .default(true)
      .meta({
        description: 'Should the group be dynamically refreshed (if not, it is a static group)',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'Enable or disable the group' })
      .exactOptional(),
    groupClass: z
      .array(
        z
          .string()
          .meta({
            description:
              'Conditions defined on nodes in the groups. There is one based on the group id, and one based on the group name.',
            examples: ['group_ubuntu'],
          }),
      )
      .exactOptional(),
    id: z
      .uuid()
      .default('{autogenerated}')
      .meta({ description: 'Group id', examples: ['32d013f7-b6d8-46c8-99d3-016307fa66c0'] })
      .exactOptional(),
    nodeIds: z
      .array(
        z
          .string()
          .meta({
            description: 'Node in the group',
            examples: ['109142a2-40eb-4e6d-84b4-7ebe3670474c'],
          }),
      )
      .meta({ description: 'List of nodes in the group' })
      .exactOptional(),
    properties: z
      .array(
        z.object({
          name: z.string().meta({ description: 'Property name', examples: ['os'] }),
          value: z
            .any()
            .meta({
              description: 'Property value (can be a string or JSON object)',
              examples: ['debian10'],
            }),
        }),
      )
      .meta({ description: 'Group properties' })
      .exactOptional(),
    query: z
      .object({
        composition: z
          .enum(['and', 'or'])
          .default('and')
          .meta({
            description: 'Boolean operator to use between each  `where` criteria.',
            examples: ['and'],
          })
          .exactOptional(),
        select: z
          .string()
          .default('node')
          .meta({
            description:
              'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
          })
          .exactOptional(),
        where: z
          .array(
            z.object({
              attribute: z
                .string()
                .meta({ description: 'Attribute to compare', examples: ['OS'] })
                .exactOptional(),
              comparator: z
                .string()
                .meta({ description: 'Comparator to use', examples: ['eq'] })
                .exactOptional(),
              objectType: z
                .string()
                .meta({ description: 'Type of the object', examples: ['node'] })
                .exactOptional(),
              value: z
                .string()
                .meta({ description: 'Value to compare against', examples: ['Linux'] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of criteria' })
          .exactOptional(),
      })
      .meta({ description: 'The criteria defining the group' })
      .exactOptional(),
  })
  .meta({ ref: 'group' })

export type Group = z.infer<typeof GroupSchema>

export const GroupCategorySchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Group category description', examples: ['Nodes by hardware provider'] })
      .exactOptional(),
    id: z
      .uuid()
      .default('{autogenerated}')
      .meta({
        description: 'Group category id, only provide it when needed.',
        examples: ['32d013f7-b6d8-46c8-99d3-016307fa66c0'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the group category', examples: ['Hardware groups'] }),
    parent: z
      .uuid()
      .meta({
        description: 'The parent category of the groups',
        examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
      }),
  })
  .meta({ ref: 'group-category' })

export type GroupCategory = z.infer<typeof GroupCategorySchema>

export const GroupCategoryUpdateSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Group category description', examples: ['Nodes by hardware provider'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the group category', examples: ['Hardware groups'] }),
    parent: z
      .uuid()
      .meta({
        description: 'The parent category of the groups',
        examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
      }),
  })
  .meta({ ref: 'group-category-update' })

export type GroupCategoryUpdate = z.infer<typeof GroupCategoryUpdateSchema>

export const GroupNewSchema = z
  .object({
    category: z
      .uuid()
      .meta({
        description: "Id of the new group's category",
        examples: ['e17ecf6a-a9f2-44de-a97c-116d24d30ff4'],
      }),
    description: z
      .string()
      .meta({ description: 'Group description', examples: ['Documentation for the group'] })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Name of the group', examples: ['Ubuntu 18.04 nodes'] }),
    dynamic: z
      .boolean()
      .default(true)
      .meta({
        description: 'Should the group be dynamically refreshed (if not, it is a static group)',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'Enable or disable the group' })
      .exactOptional(),
    id: z
      .uuid()
      .default('{autogenerated}')
      .meta({
        description: 'Group id, only provide it when needed.',
        examples: ['32d013f7-b6d8-46c8-99d3-016307fa66c0'],
      })
      .exactOptional(),
    properties: z
      .array(
        z.object({
          name: z.string().meta({ description: 'Property name', examples: ['os'] }),
          value: z
            .any()
            .meta({
              description: 'Property value (can be a string or JSON object)',
              examples: ['debian10'],
            }),
        }),
      )
      .meta({ description: 'Group properties' })
      .exactOptional(),
    query: z
      .object({
        composition: z
          .enum(['and', 'or'])
          .default('and')
          .meta({
            description: 'Boolean operator to use between each  `where` criteria.',
            examples: ['and'],
          })
          .exactOptional(),
        select: z
          .string()
          .default('node')
          .meta({
            description:
              'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
          })
          .exactOptional(),
        where: z
          .array(
            z.object({
              attribute: z
                .string()
                .meta({ description: 'Attribute to compare', examples: ['OS'] })
                .exactOptional(),
              comparator: z
                .string()
                .meta({ description: 'Comparator to use', examples: ['eq'] })
                .exactOptional(),
              objectType: z
                .string()
                .meta({ description: 'Type of the object', examples: ['node'] })
                .exactOptional(),
              value: z
                .string()
                .meta({ description: 'Value to compare against', examples: ['Linux'] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of criteria' })
          .exactOptional(),
      })
      .meta({
        description: 'The criteria defining the group. If not provided, the group will be empty.',
      })
      .exactOptional(),
    source: z
      .uuid()
      .meta({
        description:
          'The id of the group the clone will be based onto. If this parameter if provided,  the new group will be a clone of this source. Other value will override values from the source.',
        examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'group-new' })

export type GroupNew = z.infer<typeof GroupNewSchema>

export const GroupUpdateSchema = z
  .object({
    category: z
      .uuid()
      .meta({
        description: "Id of the new group's category",
        examples: ['e17ecf6a-a9f2-44de-a97c-116d24d30ff4'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Group description', examples: ['Documentation for the group'] })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Name of the group', examples: ['Ubuntu 18.04 nodes'] })
      .exactOptional(),
    dynamic: z
      .boolean()
      .default(true)
      .meta({
        description: 'Should the group be dynamically refreshed (if not, it is a static group)',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'Enable or disable the group' })
      .exactOptional(),
    query: z
      .object({
        composition: z
          .enum(['and', 'or'])
          .default('and')
          .meta({
            description: 'Boolean operator to use between each  `where` criteria.',
            examples: ['and'],
          })
          .exactOptional(),
        select: z
          .string()
          .default('node')
          .meta({
            description:
              'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
          })
          .exactOptional(),
        where: z
          .array(
            z.object({
              attribute: z
                .string()
                .meta({ description: 'Attribute to compare', examples: ['OS'] })
                .exactOptional(),
              comparator: z
                .string()
                .meta({ description: 'Comparator to use', examples: ['eq'] })
                .exactOptional(),
              objectType: z
                .string()
                .meta({ description: 'Type of the object', examples: ['node'] })
                .exactOptional(),
              value: z
                .string()
                .meta({ description: 'Value to compare against', examples: ['Linux'] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of criteria' })
          .exactOptional(),
      })
      .meta({
        description: 'The criteria defining the group. If not provided, the group will be empty.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'group-update' })

export type GroupUpdate = z.infer<typeof GroupUpdateSchema>

export const MethodParameterSchema = z
  .object({
    constraints: z.object({
      allow_empty_string: z
        .boolean()
        .meta({ description: 'can this parameter be empty ?', examples: [false] }),
      allow_whitespace_string: z
        .boolean()
        .meta({
          description:
            'can this parameter allow trailling/ending spaces, or even a full whitespace string ?',
          examples: [true],
        }),
      max_length: z.int().meta({ description: 'maximum size of a parameter', examples: [250] }),
      min_length: z.int().meta({ description: 'minimal size of a parameter', examples: [5] }),
      not_regex: z
        .string()
        .meta({ description: 'a regexp to invalidate this parameter', examples: ['^c.*'] }),
      regex: z
        .string()
        .meta({ description: 'a regex to validate this parameter', examples: ['.*'] }),
      select: z
        .array(z.string().meta({ examples: ['!='] }))
        .meta({ description: 'List of items authorized for this parameter' }),
    }),
    description: z
      .string()
      .meta({
        description: 'description of this parameter',
        examples: ['Name of a package to install'],
      }),
    name: z.string().meta({ description: 'Parameter name', examples: ['package'] }),
    typ: z
      .string()
      .meta({
        description:
          'Type of the parameter, probably just a string for now, but can be a dsc "HereString"',
        examples: ['test'],
      }),
  })
  .meta({ ref: 'methodParameter' })

export type MethodParameter = z.infer<typeof MethodParameterSchema>

export const MethodsSchema = z
  .object({
    agents: z
      .array(z.string().meta({ description: 'name of an agent', examples: ['dsc'] }))
      .meta({ description: 'List of agents compatible with this method' }),
    category: z
      .string()
      .meta({ description: 'category of this technique', examples: ['user_techniques'] }),
    condition: z
      .object({
        parameter: z
          .string()
          .meta({
            description: 'id of the parameter used to generate condition',
            examples: ['package'],
          })
          .exactOptional(),
        prefix: z
          .string()
          .meta({ description: 'Prefix used to generate condition', examples: ['package_present'] })
          .exactOptional(),
      })
      .meta({ description: 'condition generated by this method' }),
    deprecated: z
      .object({
        info: z
          .string()
          .meta({
            description: 'Information notice about the deprecation, especially how to replace it',
            examples: ['titi'],
          })
          .exactOptional(),
        replacedBy: z
          .string()
          .meta({ description: 'Id of the method replacing this method', examples: ['tutu'] })
          .exactOptional(),
      })
      .meta({ description: 'Is this method deprecated ?' }),
    desc: z
      .string()
      .meta({
        description: 'description of this method',
        examples: ['Enforce the presence of a package'],
      }),
    documentation: z
      .string()
      .meta({ description: 'full documentation of this method', examples: ['toto'] }),
    id: z.string().meta({ description: 'method id', examples: ['package_present'] }),
    name: z.string().meta({ description: 'method name', examples: ['Package present'] }),
    parameters: z
      .array(MethodParameterSchema)
      .meta({ description: 'Parameters for this technique' }),
    version: z.string().meta({ description: 'version of this technique', examples: ['1.0'] }),
  })
  .meta({ description: 'List of available generic methods' })
  .meta({ ref: 'methods' })

export type Methods = z.infer<typeof MethodsSchema>

export const OsSchema = z
  .object({
    fullName: z
      .string()
      .meta({
        description: 'The long description name of the os',
        examples: ['Debian GNU/Linux 9 (stretch)'],
      }),
    name: z
      .enum([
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
      ])
      .meta({ description: 'For Linux, a distribution, for Windows, the commercial name' }),
    servicePack: z
      .string()
      .meta({ description: 'a service pack informationnal string' })
      .exactOptional(),
    type: z.enum(['linux', 'windows', 'solaris', 'aix', 'freebsd', 'unknown']),
    version: z
      .string()
      .meta({ description: 'A string representation of the version', examples: [9.5] }),
  })
  .meta({ ref: 'os' })

export type Os = z.infer<typeof OsSchema>

export const TimezoneSchema = z
  .object({
    name: z.string().meta({ description: 'The standard name of the timezone', examples: ['CEST'] }),
    offset: z
      .string()
      .meta({ description: 'Timezone offset compared to UTC, in +/-HHMM format', examples: [200] }),
  })
  .meta({ description: 'Timezone information of the node.' })
  .meta({ ref: 'timezone' })

export type Timezone = z.infer<typeof TimezoneSchema>

export const NodeAddSchema = z
  .array(
    z.object({
      agentKey: AgentKeySchema.exactOptional(),
      hostname: z
        .string()
        .meta({
          description: 'The fully qualified name of the node',
          examples: ['my.node.hostname.local'],
        }),
      id: z
        .string()
        .meta({
          description: 'The Rudder node unique identifier in /opt/rudder/etc/uuid.hive',
          examples: ['378740d3-c4a9-4474-8485-478e7e52db52'],
        }),
      ipAddresses: z
        .array(z.string().meta({ examples: ['192.168.180.90'] }))
        .meta({ description: 'an array of IPs.' }),
      machineType: z
        .enum([
          'vmware',
          'physical',
          'vm',
          'solariszone',
          'qemu',
          'xen',
          'aixlpar',
          'hyperv',
          'bsdjail',
        ])
        .meta({ description: 'The kind of machine for the node (use vm for a generic VM)' }),
      os: OsSchema,
      policyMode: z
        .enum(['enforce', 'audit'])
        .meta({
          description:
            'The policy mode for the node. Can only be specified when status=accepted. If not specified, the default (global) mode will be used',
        })
        .exactOptional(),
      policyServerId: z
        .string()
        .meta({
          description: 'The policy server ID for that node. By default, "root"',
          examples: ['root'],
        })
        .exactOptional(),
      properties: z
        .array(
          z.object({
            name: z.string().meta({ description: 'Property name', examples: ['datacenter'] }),
            value: z
              .any()
              .meta({
                description: 'Property value (can be a string or JSON object)',
                examples: ['AMS2'],
              }),
          }),
        )
        .meta({
          description: 'Node properties (either set by user or filled by third party sources)',
        }),
      state: z
        .enum(['enabled', 'ignored', 'empty-policies', 'initializing', 'preparing-eol'])
        .meta({
          description:
            'Node lifecycle state. Can only be specified when status=accepted. If not specified, enable is used',
        })
        .exactOptional(),
      status: z.enum(['accepted', 'pending']).meta({ description: 'Target status of the node' }),
      timezone: TimezoneSchema.exactOptional(),
    }),
  )
  .meta({ ref: 'node-add' })

export type NodeAdd = z.infer<typeof NodeAddSchema>

export const NodeFullSchema = z
  .object({
    accounts: z
      .array(z.string().meta({ description: 'User present on the system', examples: ['root'] }))
      .meta({ description: 'User accounts declared in the node' })
      .exactOptional(),
    architectureDescription: z
      .string()
      .meta({
        description: 'Information about CPU architecture (32/64 bits)',
        examples: ['x86_64'],
      })
      .exactOptional(),
    bios: z
      .object({
        description: z
          .string()
          .meta({
            description: 'System provided description of the BIOS (long name)',
            examples: ['FIXME'],
          })
          .exactOptional(),
        editor: z
          .string()
          .meta({ description: 'BIOS editor', examples: ['innotek GmbH'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'BIOS name', examples: ['VirtualBox'] })
          .exactOptional(),
        quantity: z
          .int()
          .meta({ description: 'Number of BIOS on the machine', examples: [1] })
          .exactOptional(),
        releaseDate: z
          .string()
          .meta({ description: 'Release date of the BIOS', examples: ['2006-12-01 00:00:00+0000'] })
          .exactOptional(),
        version: z
          .string()
          .meta({ description: 'BIOS version', examples: ['1.2.3'] })
          .exactOptional(),
      })
      .meta({ description: 'BIOS information' })
      .exactOptional(),
    controllers: z
      .array(
        z.object({
          description: z
            .string()
            .meta({ description: 'System provided description of the controller' })
            .exactOptional(),
          manufacturer: z.string().meta({ description: 'Controller manufacturer' }).exactOptional(),
          name: z.string().meta({ description: 'Controller name' }).exactOptional(),
          quantity: z
            .int()
            .meta({ description: 'Quantity of that controller', examples: [1] })
            .exactOptional(),
          type: z.string().meta({ description: 'Controller type' }).exactOptional(),
        }),
      )
      .meta({ description: 'Physical controller information' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A human intended description of the node (not used)', examples: [''] })
      .exactOptional(),
    environmentVariables: z
      .array(
        z.object({
          name: z
            .string()
            .meta({ description: 'Environment variable name', examples: ['LANG'] })
            .exactOptional(),
          value: z
            .string()
            .meta({ description: 'Environment variable value', examples: ['en_US.UTF-8'] })
            .exactOptional(),
        }),
      )
      .meta({
        description: 'Environment variables defined on the node in the context of the agent',
      })
      .exactOptional(),
    fileSystems: z
      .array(
        z.object({
          description: z
            .string()
            .meta({ description: 'Description of the file system' })
            .exactOptional(),
          fileCount: z
            .int()
            .meta({ description: 'Number of files', examples: [1456] })
            .exactOptional(),
          freeSpace: z
            .int()
            .meta({ description: 'Free space remaining', examples: [3487] })
            .exactOptional(),
          mountPoint: z
            .string()
            .meta({ description: 'Mount point', examples: ['/srv'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Type of file system (`ext4`, `swap`, etc.)', examples: ['ext4'] })
            .exactOptional(),
          totalSpace: z
            .int()
            .meta({ description: 'Total space', examples: [208869] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'File system declared on the node' })
      .exactOptional(),
    hostname: z
      .string()
      .meta({ description: 'Fully qualified name of the node', examples: ['node1.example.com'] }),
    id: z
      .string()
      .meta({
        description: 'Unique id of the node',
        examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    ipAddresses: z
      .array(z.string().meta({ description: 'IP of the node', examples: ['192.168.23.45'] }))
      .meta({ description: 'IP addresses of the node (IPv4 and IPv6)' }),
    lastInventoryDate: z.iso
      .date()
      .meta({
        description:
          'Date and time of the latest generated inventory, if one is available (node time). Up to API v11, format was: "YYYY-MM-dd HH:mm"',
        examples: ['2020-02-29T10:11:32Z'],
      })
      .exactOptional(),
    lastRunDate: z.iso
      .date()
      .meta({
        description:
          'Date and time of the latest run, if one is available (node time). Up to API v11, format was: "YYYY-MM-dd HH:mm"',
        examples: ['2020-02-29T14:48:28Z'],
      })
      .exactOptional(),
    machine: z
      .object({
        id: z
          .string()
          .meta({ description: 'Rudder unique identifier for the machine' })
          .exactOptional(),
        manufacturer: z
          .string()
          .meta({
            description: 'Information about machine manufacturer',
            examples: ['innotek GmbH'],
          })
          .exactOptional(),
        provider: z
          .string()
          .meta({ description: 'In the case of VM, the VM technology', examples: ['vbox'] })
          .exactOptional(),
        serialNumber: z
          .string()
          .meta({
            description: 'If available, a unique identifier provided by the machine',
            examples: ['ece12459-2b90-49c9-ab1e-72e38f797421'],
          })
          .exactOptional(),
        type: z
          .enum(['Physical', 'Virtual'])
          .meta({ description: 'Type of the machine', examples: ['Virtual'] })
          .exactOptional(),
      })
      .meta({ description: 'Information about the underlying machine' })
      .exactOptional(),
    managementTechnology: z
      .array(
        z
          .looseObject({
            capabilities: z
              .array(
                z
                  .string()
                  .meta({
                    description:
                      'Special capacities of the agent, like parsing xml or yaml, support of advanced acl, etc.',
                    examples: ['xml'],
                  }),
              )
              .meta({ description: 'List of agent capabilities' })
              .exactOptional(),
            name: z.string().meta({ description: 'Agent name', examples: ['Rudder'] }),
            nodeKind: z
              .string()
              .meta({
                description:
                  'kind of node for the management engine, like `root`, `relay`, `node`, `root-component`',
                examples: ['node'],
              })
              .exactOptional(),
            rootComponents: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'A role that node fulfills in management technology',
                    examples: ['rudder-db'],
                  }),
              )
              .meta({ description: 'Roles fulfilled by the agent' })
              .exactOptional(),
            version: z
              .string()
              .meta({ description: 'Agent version', examples: ['6.0.3.release-1.EL.7'] })
              .exactOptional(),
          })
          .refine((val) => ['value'].every((key) => key in val)),
      )
      .meta({ description: 'Management agents running on the node' }),
    managementTechnologyDetails: z
      .object({
        cfengineKeys: z
          .array(
            z
              .string()
              .meta({
                description: 'Certificate (or public key for <6.0 agents) used by the agent',
                examples: [
                  '-----BEGIN CERTIFICATE-----\\nMIIFqDCC[...]3tALNn\\n-----END CERTIFICATE-----',
                ],
              }),
          )
          .meta({ description: 'Certificates used by the agent' })
          .exactOptional(),
        cfengineUser: z
          .string()
          .meta({ description: 'Local user account used by the agent', examples: ['root'] })
          .exactOptional(),
      })
      .meta({ description: 'Additional information about management technology' })
      .exactOptional(),
    memories: z
      .array(
        z
          .object({
            capacity: z
              .int()
              .meta({ description: 'Size of modules', examples: [2] })
              .exactOptional(),
            caption: z
              .string()
              .meta({ description: 'Manufacturer provided information about the module' })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'System provided description' })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Name of the memory slot or memory module' })
              .exactOptional(),
            quantity: z
              .string()
              .meta({ description: 'Number of modules in that slot', examples: [1] })
              .exactOptional(),
            serialNumber: z
              .string()
              .meta({ description: 'Serial number of the module' })
              .exactOptional(),
            slotNumber: z
              .int()
              .meta({ description: 'Slot number', examples: [3] })
              .exactOptional(),
            speed: z
              .int()
              .meta({ description: 'Memory speed (frequency)', examples: [1066] })
              .exactOptional(),
            type: z.string().meta({ description: 'Memory slot type' }).exactOptional(),
          })
          .meta({ description: 'Memory slots' }),
      )
      .meta({ description: 'Memory slots' })
      .exactOptional(),
    networkInterfaces: z
      .array(
        z.object({
          dhcpServer: z
            .string()
            .meta({
              description: 'DHCP server managing that network interface',
              examples: ['192.168.34.5'],
            })
            .exactOptional(),
          ipAddresses: z
            .array(z.string().meta({ description: 'IP address', examples: ['192.168.76.4'] }))
            .meta({ description: 'IP addresses of the network interface' })
            .exactOptional(),
          macAddress: z
            .string()
            .meta({
              description: 'MAC address of the network interface',
              examples: ['08:00:27:6f:5c:14'],
            })
            .exactOptional(),
          mask: z
            .array(
              z
                .string()
                .meta({ description: 'Network interface mask', examples: ['255.255.255.0'] }),
            )
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Interface name (for ex "eth0")', examples: ['eth0'] })
            .exactOptional(),
          speed: z
            .string()
            .meta({ description: 'Information about synchronization speed', examples: ['1000'] })
            .exactOptional(),
          status: z
            .string()
            .meta({
              description: 'network interface status (enabled or not, up or down)',
              examples: ['Up'],
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description: 'Information about the type of network interface',
              examples: ['ethernet'],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Detailed information about registered network interfaces on the node' })
      .exactOptional(),
    os: z
      .object({
        fullName: z
          .string()
          .meta({
            description: 'Full operating system name',
            examples: ['CentOS Linux release 7.6.1810 (Core)'],
          }),
        kernelVersion: z
          .string()
          .meta({
            description: 'Version of the OS kernel',
            examples: ['3.10.0-957.1.3.el7.x86_64'],
          }),
        name: z
          .string()
          .meta({
            description: 'Operating system name (distribution on Linux, etc.)',
            examples: ['Centos'],
          }),
        servicePack: z
          .string()
          .meta({ description: 'If relevant, the service pack of the OS', examples: ['3'] })
          .exactOptional(),
        type: z
          .enum(['Windows', 'Linux', 'AIX', 'FreeBSD'])
          .meta({ description: 'Family of the OS', examples: ['Linux'] }),
        version: z.string().meta({ description: 'OS version', examples: ['7.6.1810'] }),
      })
      .meta({ description: 'Information about the operating system' })
      .exactOptional(),
    policyMode: z
      .enum(['enforce', 'audit', 'default'])
      .meta({
        description: 'Rudder policy mode for the node (`default` follows the global configuration)',
        examples: ['audit'],
      })
      .exactOptional(),
    policyServerId: z
      .string()
      .meta({ description: 'Rudder policy server managing the node', examples: ['root'] }),
    ports: z
      .array(
        z.object({
          description: z
            .string()
            .meta({ description: 'System provided description of the port' })
            .exactOptional(),
          name: z.string().meta({ description: 'Port name' }).exactOptional(),
          quantity: z
            .int()
            .meta({ description: 'Quantity of similar ports', examples: [1] })
            .exactOptional(),
          type: z.string().meta({ description: 'Port type' }).exactOptional(),
        }),
      )
      .meta({ description: 'Physical port information objects' })
      .exactOptional(),
    processes: z
      .array(
        z
          .object({
            cpuUsage: z
              .int()
              .meta({ description: 'CPU used by the process (at inventory time)', examples: [1] })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'System provided description about the process' })
              .exactOptional(),
            memory: z
              .float32()
              .meta({
                description: 'Memory allocated to the process (at inventory time)',
                examples: [0.4000000059604645],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Process name', examples: ['/usr/sbin/httpd -DFOREGROUND'] })
              .exactOptional(),
            pid: z
              .int()
              .meta({ description: 'PID of the process', examples: [3576] })
              .exactOptional(),
            started: z.iso
              .date()
              .meta({
                description: 'Started date and time of the process',
                examples: ['2020-02-29 00:24'],
              })
              .exactOptional(),
            tty: z
              .string()
              .meta({ description: 'TTY to which the process is', examples: ['?'] })
              .exactOptional(),
            user: z
              .string()
              .meta({ description: 'User account who started the process', examples: ['apache'] })
              .exactOptional(),
            virtualMemory: z
              .int()
              .meta({
                description: 'Virtual memory allocated to the process (at inventory time)',
                examples: [4380],
              })
              .exactOptional(),
          })
          .meta({ description: 'Process information' }),
      )
      .meta({ description: 'Process running (at inventory time)' })
      .exactOptional(),
    processors: z
      .array(
        z.object({
          arch: z
            .string()
            .meta({ description: 'CPU architecture', examples: ['i386'] })
            .exactOptional(),
          core: z
            .int()
            .meta({ description: 'Number of core for that CPU', examples: [1] })
            .exactOptional(),
          cpuid: z.string().meta({ description: 'Identifier of the CPU' }).exactOptional(),
          description: z
            .string()
            .meta({ description: 'System provided description of the CPU' })
            .exactOptional(),
          externalClock: z
            .string()
            .meta({ description: 'External clock used by the CPU' })
            .exactOptional(),
          familyName: z.string().meta({ description: 'CPU family' }).exactOptional(),
          manufacturer: z
            .string()
            .meta({ description: 'CPU manufacturer', examples: ['Intel'] })
            .exactOptional(),
          model: z
            .int()
            .meta({ description: 'CPU model', examples: [158] })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description: 'CPU name',
              examples: ['Intel(R) Core(TM) i7-7700HQ CPU @ 2.80GHz'],
            })
            .exactOptional(),
          quantity: z
            .int()
            .meta({ description: 'Number of CPU with these features', examples: [1] })
            .exactOptional(),
          speed: z
            .int()
            .meta({ description: 'Speed (frequency) of the CPU', examples: [2800] })
            .exactOptional(),
          stepping: z
            .int()
            .meta({ description: 'Stepping or power management information', examples: [9] })
            .exactOptional(),
          thread: z
            .int()
            .meta({ description: 'Number of thread by core for the CPU', examples: [1] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'CPU information' })
      .exactOptional(),
    properties: z
      .array(
        z.object({
          name: z.string().meta({ description: 'Property name', examples: ['datacenter'] }),
          value: z
            .any()
            .meta({
              description: 'Property value (can be a string or JSON object)',
              examples: ['AMS2'],
            }),
        }),
      )
      .meta({
        description: 'Node properties (either set by user or filled by third party sources)',
      }),
    ram: z.int().meta({ description: 'Size of RAM in MB' }).exactOptional(),
    slots: z
      .array(
        z.object({
          description: z
            .string()
            .meta({ description: 'System provided description of the slots' })
            .exactOptional(),
          name: z.string().meta({ description: 'Slot name or identifier' }).exactOptional(),
          quantity: z.int().meta({ description: 'Quantity of similar slots' }).exactOptional(),
          status: z
            .string()
            .meta({ description: 'Slot status (used, powered, etc)' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Physical extension slot information' })
      .exactOptional(),
    software: z
      .array(
        z.object({
          description: z
            .string()
            .meta({
              description: 'A description of the software',
              examples: ['A library for getting files from web servers'],
            })
            .exactOptional(),
          editor: z
            .string()
            .meta({ description: 'Editor of the software', examples: ['CentOS'] })
            .exactOptional(),
          license: z
            .object({
              description: z.string().meta({ description: 'License description' }).exactOptional(),
              expirationDate: z.iso
                .date()
                .meta({ description: 'License expiration date' })
                .exactOptional(),
              name: z.string().meta({ description: 'License name' }).exactOptional(),
              oem: z
                .string()
                .meta({ description: 'Is this an OEM license (and information)' })
                .exactOptional(),
              productId: z
                .string()
                .meta({ description: 'License product identifier' })
                .exactOptional(),
              productKey: z.string().meta({ description: 'License key' }).exactOptional(),
            })
            .meta({ description: 'Information about the license' })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description: 'Name of the software (as reported by the node)',
              examples: ['libcurl'],
            })
            .exactOptional(),
          releaseDate: z.iso
            .date()
            .meta({ description: 'Release date of the software' })
            .exactOptional(),
          version: z
            .string()
            .meta({ description: 'Version of the software', examples: ['7.29.0-54.el7_7.2'] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Software installed on the node (can have thousands items)' })
      .exactOptional(),
    softwareUpdate: z
      .array(
        z.object({
          arch: z.string().meta({ description: 'CPU architecture of the update' }).exactOptional(),
          description: z
            .string()
            .meta({ description: 'details about the content of the update, if available' })
            .exactOptional(),
          from: z
            .string()
            .meta({ description: 'tool that discovered that update' })
            .exactOptional(),
          ids: z
            .array(
              z
                .string()
                .meta({
                  description:
                    'Related identifiers, can be CVE number, vendor-specific advisory (RHSA, etc.)',
                }),
            )
            .exactOptional(),
          kind: z
            .enum(['none', 'security', 'defect', 'enhancement', 'other'])
            .meta({ description: 'if available, kind of patch provided by that update, else none' })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'name of software that can be updated' })
            .exactOptional(),
          severity: z
            .enum(['critical', 'high', 'moderate', 'low', 'other'])
            .meta({ description: 'if available, the severity of the update' })
            .exactOptional(),
          source: z
            .string()
            .meta({ description: 'information about the source providing that update' })
            .exactOptional(),
          version: z
            .string()
            .meta({ description: 'available version for software' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Software that can be updated on that machine' })
      .exactOptional(),
    sound: z
      .array(
        z.object({
          description: z
            .string()
            .meta({ description: 'System provided description of the sound card' })
            .exactOptional(),
          name: z.string().meta({ description: 'Sound card name' }).exactOptional(),
          quantity: z
            .int()
            .meta({ description: 'Quantity of similar sound cards', examples: [1] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Sound card information' })
      .exactOptional(),
    status: z
      .enum(['pending', 'accepted', 'deleted'])
      .meta({ description: 'Status of the node', examples: ['accepted'] }),
    storage: z
      .array(
        z.object({
          description: z
            .string()
            .meta({ description: 'System provided information about the storage' })
            .exactOptional(),
          firmware: z
            .string()
            .meta({ description: 'Storage firmware information', examples: ['10'] })
            .exactOptional(),
          manufacturer: z.string().meta({ description: 'Storage manufacturer' }).exactOptional(),
          model: z
            .string()
            .meta({ description: 'Storage model', examples: ['VBOXHARDDISK'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Storage name', examples: ['sda'] })
            .exactOptional(),
          quantity: z
            .int()
            .meta({ description: 'Quantity of similar storage', examples: [1] })
            .exactOptional(),
          serialNumber: z
            .string()
            .meta({ description: 'Storage serial number', examples: ['000a1954'] })
            .exactOptional(),
          size: z
            .int()
            .meta({ description: 'Storage size in MB', examples: [85899] })
            .exactOptional(),
          type: z
            .string()
            .meta({ description: 'Storage type', examples: ['disk'] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Storage (disks) information objects' })
      .exactOptional(),
    timezone: z
      .looseObject({
        name: z.string().meta({ description: 'Timezone name', examples: ['UTC'] }),
        offset: z
          .string()
          .meta({ description: 'Timezone offset to UTC', examples: ['+0000'] })
          .exactOptional(),
      })
      .refine((val) => ['value'].every((key) => key in val))
      .exactOptional(),
    videos: z
      .array(
        z.object({
          chipset: z
            .string()
            .meta({ description: 'information about video card chipset' })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'System provided description for that video card' })
            .exactOptional(),
          memory: z
            .string()
            .meta({ description: 'Quantity of memory for that video card' })
            .exactOptional(),
          name: z.string().meta({ description: 'Video card name' }).exactOptional(),
          quantity: z
            .int()
            .meta({ description: 'Quantity of similar video cards', examples: [1] })
            .exactOptional(),
          resolution: z
            .string()
            .meta({ description: 'Resolution used by that video card at inventory time' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Video card information' })
      .exactOptional(),
    virtualMachines: z
      .array(
        z.object({
          description: z
            .string()
            .meta({ description: 'System provided description of the hosted virtual machine' })
            .exactOptional(),
          memory: z
            .string()
            .meta({ description: 'Memory allocated to the hosted virtual machine' })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Name of the hosted virtual machine' })
            .exactOptional(),
          owner: z
            .string()
            .meta({ description: 'Owner of the hosted virtual machine' })
            .exactOptional(),
          status: z
            .string()
            .meta({ description: 'Status (up, starting, etc) of the hosted virtual machine' })
            .exactOptional(),
          subsystem: z
            .string()
            .meta({ description: 'Technology of the hosted virtual machine' })
            .exactOptional(),
          type: z
            .string()
            .meta({ description: 'Type of the hosted virtual machine' })
            .exactOptional(),
          uuid: z
            .string()
            .meta({ description: 'Unique identifier of the hosted virtual machine' })
            .exactOptional(),
          vcpu: z
            .string()
            .meta({ description: 'Number of virtual CPU allocated to the hosted virtual machine' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Hosted virtual machine information' })
      .exactOptional(),
  })
  .meta({ ref: 'node-full' })

export type NodeFull = z.infer<typeof NodeFullSchema>

export const NodeInheritedPropertiesSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique id of the node',
        examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
      }),
    properties: z
      .array(
        z.object({
          hierarchy: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({
                    description: 'in the case of a group, its identifier',
                    examples: ['9180b869-08a3-4173-9dd4-ab68f227e76c'],
                  })
                  .exactOptional(),
                kind: z
                  .enum(['global', 'group'])
                  .meta({
                    description: "The kind of object from which the property's value is inherited",
                    examples: ['global'],
                  }),
                name: z
                  .string()
                  .meta({
                    description: 'in the case of a group, its name',
                    examples: ['all centos7'],
                  })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({
                    description:
                      'a string representation of the value. If it was a json value, it will be escaped.',
                    examples: ['{"array":[1,2],"object":{"parent":"value"},"string":"parent"}'],
                  }),
              }),
            )
            .meta({
              description:
                'A description of the inheritance hierarchy for that property, with most direct parent at head and oldest one at tail',
            })
            .exactOptional(),
          name: z.string().meta({ description: 'Property name', examples: ['datacenter'] }),
          origval: z
            .any()
            .meta({
              description:
                'The original value (ie, before overriding and inheritance resolution) for that node',
              examples: ['AMS2'],
            })
            .exactOptional(),
          provider: z
            .enum(['inherited', 'overridden', 'plugin name like datasources'])
            .meta({
              description: 'Property provider (if the property is not a simple node property)',
            })
            .exactOptional(),
          value: z
            .any()
            .meta({
              description:
                'Resolved (ie, with inheritance and overriding done) property value (can be a string or JSON object)',
              examples: ['AMS2'],
            }),
        }),
      )
      .meta({
        description: 'Node properties (either set by user or filled by third party sources)',
      }),
  })
  .meta({ ref: 'node-inherited-properties' })

export type NodeInheritedProperties = z.infer<typeof NodeInheritedPropertiesSchema>

export const NodeSettingsSchema = z
  .object({
    agentKey: AgentKeySchema.exactOptional(),
    policyMode: z
      .enum(['audit', 'enforce', 'default'])
      .meta({
        description:
          'In which mode the node will apply its configuration policy. Use `default` to use the global mode.',
        examples: ['audit'],
      })
      .exactOptional(),
    properties: z
      .array(
        z.object({
          name: z.string().meta({ description: 'Property name', examples: ['datacenter'] }),
          value: z
            .any()
            .meta({
              description: 'Property value (can be a string or JSON object)',
              examples: ['AMS2'],
            }),
        }),
      )
      .exactOptional(),
    state: z
      .enum(['enabled', 'ignored', 'empty-policies', 'initializing', 'preparing-eol'])
      .meta({
        description:
          'The node life cycle state. See [dedicated doc](https://docs.rudder.io/reference/current/usage/advanced_node_management.html#node-lifecycle) for more information.',
        examples: ['enabled'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'node-settings' })

export type NodeSettings = z.infer<typeof NodeSettingsSchema>

export const ParameterSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Description of the parameter',
        examples: ['Default inform message put in footer of managed files by Rudder'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Name of the parameter', examples: ['rudder_file_edit_footer'] }),
    overridable: z
      .boolean()
      .meta({ description: 'Is the global parameter overridable by node', examples: [false] })
      .exactOptional(),
    value: z
      .any()
      .meta({
        description: 'Value of the parameter',
        examples: ['### End of file managed by Rudder ###'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'parameter' })

export type Parameter = z.infer<typeof ParameterSchema>

export const RuleTargetSchema = z
  .enum([
    'special:all',
    'special:all_exceptPolicyServers',
    'special:all_policyServers',
    'policyServer:${policyServerId}',
    'group:${nodeGroupId}',
  ])
  .meta({
    description: 'Node and special groups targeted by that rule',
    examples: ['policyServer:root'],
  })
  .meta({ ref: 'rule-target' })

export type RuleTarget = z.infer<typeof RuleTargetSchema>

export const RuleTargetsSchema = z
  .array(
    z
      .object({
        exclude: z
          .object({ or: z.array(RuleTargetSchema).exactOptional() })
          .meta({ description: 'list of groups to exclude from rule application' }),
        include: z
          .object({ or: z.array(RuleTargetSchema).exactOptional() })
          .meta({ description: 'list of groups to include in rule application' }),
      })
      .meta({
        examples: [
          {
            exclude: { or: ['policyServer:root', 'group:cd377524-808b-4b42-8724-6ef308efeac7'] },
            include: { or: ['special:all'] },
          },
        ],
      }),
  )
  .meta({ description: 'Node and special groups targeted by that rule' })
  .meta({ ref: 'rule-targets' })

export type RuleTargets = z.infer<typeof RuleTargetsSchema>

export const RuleSchema = z
  .object({
    directives: z
      .array(z.string().meta({ description: 'Directive id' }))
      .meta({ description: 'Directives linked to the rule' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Rule name', examples: ['Security policy'] })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Is the rule enabled', examples: [true] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ description: 'Rule id', examples: ['0c1713ae-cb9d-4f7b-abda-ca38c5d643ea'] })
      .exactOptional(),
    longDescription: z
      .string()
      .meta({
        description: 'Rule documentation',
        examples: ['This rules should be applied to all Linux nodes required basic hardening'],
      })
      .exactOptional(),
    shortDescription: z
      .string()
      .meta({
        description: 'One line rule description',
        examples: ['Baseline applying CIS guidelines'],
      })
      .exactOptional(),
    system: z
      .boolean()
      .meta({ description: 'If true it is an internal Rudder rule', examples: [false] })
      .exactOptional(),
    tags: z
      .array(
        z
          .object({
            name: z
              .string()
              .meta({ description: 'Value of the `name` key', examples: ['value'] })
              .exactOptional(),
          })
          .meta({ examples: [{ customer: 'MyCompany' }] }),
      )
      .exactOptional(),
    targets: RuleTargetsSchema.exactOptional(),
  })
  .meta({ ref: 'rule' })

export type Rule = z.infer<typeof RuleSchema>

export const RuleCategorySchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Rules category description',
        examples: ['Baseline applying CIS guidelines'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .default('{autogenerated}')
      .meta({
        description: 'Rule category id, only provide it when needed.',
        examples: ['32d013f7-b6d8-46c8-99d3-016307fa66c0'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the rule category', examples: ['Security policies'] }),
    parent: z
      .uuid()
      .meta({
        description: 'The parent category of the rules',
        examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
      }),
  })
  .meta({ ref: 'rule-category' })

export type RuleCategory = z.infer<typeof RuleCategorySchema>

export const RuleCategoryUpdateSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Rules category description',
        examples: ['Baseline applying CIS guidelines'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the rule category', examples: ['Security policies'] }),
    parent: z
      .uuid()
      .meta({
        description: 'The parent category of the rules',
        examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
      }),
  })
  .meta({ ref: 'rule-category-update' })

export type RuleCategoryUpdate = z.infer<typeof RuleCategoryUpdateSchema>

export const RuleNewSchema = z
  .object({
    category: z
      .uuid()
      .meta({
        description:
          'The parent category id. If provided, the new rule will be in this parent category',
        examples: ['38e0c6ea-917f-47b8-82e0-e6a1d3dd62ca'],
      })
      .exactOptional(),
    directives: z
      .array(z.string().meta({ description: 'Directive id' }))
      .meta({ description: 'Directives linked to the rule' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Rule name', examples: ['Security policy'] })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Is the rule enabled', examples: [true] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ description: 'Rule id', examples: ['0c1713ae-cb9d-4f7b-abda-ca38c5d643ea'] })
      .exactOptional(),
    longDescription: z
      .string()
      .meta({
        description: 'Rule documentation',
        examples: ['This rules should be applied to all Linux nodes required basic hardening'],
      })
      .exactOptional(),
    shortDescription: z
      .string()
      .meta({
        description: 'One line rule description',
        examples: ['Baseline applying CIS guidelines'],
      })
      .exactOptional(),
    source: z
      .uuid()
      .meta({
        description:
          'The id of the rule the clone will be based onto. If this parameter if provided, the new rule will be a clone of this source. Other value will override values from the source.',
        examples: ['b9f6d98a-28bc-4d80-90f7-d2f14269e215'],
      })
      .exactOptional(),
    system: z
      .boolean()
      .meta({ description: 'If true it is an internal Rudder rule', examples: [false] })
      .exactOptional(),
    tags: z
      .array(
        z
          .object({
            name: z
              .string()
              .meta({ description: 'Value of the `name` key', examples: ['value'] })
              .exactOptional(),
          })
          .meta({ examples: [{ customer: 'MyCompany' }] }),
      )
      .exactOptional(),
    targets: RuleTargetsSchema.exactOptional(),
  })
  .meta({ ref: 'rule-new' })

export type RuleNew = z.infer<typeof RuleNewSchema>

export const RuleWithCategorySchema = z
  .object({
    category: z
      .uuid()
      .meta({
        description: 'The parent category id.',
        examples: ['38e0c6ea-917f-47b8-82e0-e6a1d3dd62ca'],
      })
      .exactOptional(),
    directives: z
      .array(z.string().meta({ description: 'Directive id' }))
      .meta({ description: 'Directives linked to the rule' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Rule name', examples: ['Security policy'] })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Is the rule enabled', examples: [true] })
      .exactOptional(),
    id: z
      .uuid()
      .meta({ description: 'Rule id', examples: ['0c1713ae-cb9d-4f7b-abda-ca38c5d643ea'] })
      .exactOptional(),
    longDescription: z
      .string()
      .meta({
        description: 'Rule documentation',
        examples: ['This rules should be applied to all Linux nodes required basic hardening'],
      })
      .exactOptional(),
    shortDescription: z
      .string()
      .meta({
        description: 'One line rule description',
        examples: ['Baseline applying CIS guidelines'],
      })
      .exactOptional(),
    system: z
      .boolean()
      .meta({ description: 'If true it is an internal Rudder rule', examples: [false] })
      .exactOptional(),
    tags: z
      .array(
        z
          .object({
            name: z
              .string()
              .meta({ description: 'Value of the `name` key', examples: ['value'] })
              .exactOptional(),
          })
          .meta({ examples: [{ customer: 'MyCompany' }] }),
      )
      .exactOptional(),
    targets: RuleTargetsSchema.exactOptional(),
  })
  .meta({ ref: 'rule-with-category' })

export type RuleWithCategory = z.infer<typeof RuleWithCategorySchema>

export const SecretsSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'The description of the secret to identify it more easily',
        examples: ['Password of my super secret user account'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the secret used as a reference on the value',
        examples: ['secret-password'],
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description: 'The value of the secret it will not be exposed in the interface',
        examples: ['nj-k;EO32!kFWewn2Nk,u'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'secrets' })

export type Secrets = z.infer<typeof SecretsSchema>

export const TechniquesSchema = z.array(EditorTechniqueSchema).meta({ ref: 'techniques' })

export type Techniques = z.infer<typeof TechniquesSchema>

export const TechniquesResourcesSchema = z
  .array(
    z.object({
      name: z
        .string()
        .meta({ description: "Resource's name", examples: ['apply-policy.robot'] })
        .exactOptional(),
      state: z
        .string()
        .meta({ description: 'State of the resource', examples: ['untouched'] })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'techniques-resources' })

export type TechniquesResources = z.infer<typeof TechniquesResourcesSchema>

export const TechniquesRevisionsSchema = z
  .array(
    z.object({
      author: z.string().meta({ description: "Commit's author", examples: ['admin'] }),
      date: z
        .string()
        .meta({ description: "Commit's date", examples: ['2022-06-14T16:20:40+02:00'] }),
      message: z
        .string()
        .meta({ description: "Commit's message", examples: ['Committing technique bar'] }),
      revision: z
        .string()
        .meta({
          description: 'Revision ID',
          examples: ['6faf7e9c47f2c3a41784598b5acf2883bd4e1e08'],
        }),
    }),
  )
  .meta({ ref: 'techniques-revisions' })

export type TechniquesRevisions = z.infer<typeof TechniquesRevisionsSchema>

export const TechniquesVersionsSchema = z
  .array(
    z
      .object({
        name: z.string().meta({ description: 'Technique name' }).exactOptional(),
        versions: z
          .array(z.string().meta({ description: 'Technique version' }))
          .meta({ description: 'Available versions for this technique' })
          .exactOptional(),
      })
      .meta({ examples: [{ name: 'userManagement', version: ['1.0', '1.2', '3.0'] }] }),
  )
  .meta({ ref: 'techniques-versions' })

export type TechniquesVersions = z.infer<typeof TechniquesVersionsSchema>

export const UsersSchema = z
  .object({
    isPreHahed: z
      .union([z.literal(false), z.literal(true)])
      .meta({
        description:
          'If you want to provide hashed password set this property to `true` otherwise we will hash the plain password and store the hash',
      })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description: 'this password will be hashed for you if the `isPreHashed` is set on false',
        examples: ['passwdWillBeStoredHashed'],
      })
      .exactOptional(),
    role: z
      .array(z.string().meta({ examples: ['user'] }))
      .meta({ description: "Defined user's permissions" })
      .exactOptional(),
    username: z
      .string()
      .meta({ examples: ['John Doe'] })
      .exactOptional(),
  })
  .meta({ ref: 'users' })

export type Users = z.infer<typeof UsersSchema>

export const ValidatedUserSchema = z
  .object({
    isValidated: z
      .boolean()
      .meta({ description: "whether the user's actions generate chanque-request or not" }),
    userExists: z.boolean().meta({ description: 'whether the user exists in file or not' }),
    username: z.string().meta({ examples: ['John Do'] }),
  })
  .meta({ description: 'list of users with their workflow settings' })
  .meta({ ref: 'validated-user' })

export type ValidatedUser = z.infer<typeof ValidatedUserSchema>

export const ArchiveKindParamsSchema = resolver(
  z.enum(['full', 'groups', 'rules', 'directives', 'parameters']).meta({ examples: ['full'] }),
)
export const ChangeRequestIdParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .meta({ description: 'Change request id', examples: [37] }),
)
export const ComplianceLevelParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .default(10)
    .meta({ examples: [4] }),
)
export const CompliancePercentPrecisionParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .default(2)
    .meta({ examples: [0] }),
)
export const DatasourceIdParamsSchema = resolver(
  z.string().meta({ examples: ['test-data-source'] }),
)
export const DirectiveIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
)
export const GroupCategoryIdParamsSchema = resolver(
  z
    .uuid()
    .meta({ description: 'Group category id', examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
)
export const GroupIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
)
export const IncludeParamsSchema = resolver(
  z
    .string()
    .default('default')
    .meta({ examples: ['minimal'] }),
)
export const NodeCompositionParamsSchema = resolver(
  z
    .enum(['and', 'or'])
    .default('and')
    .meta({ examples: ['and'] }),
)
export const NodeDeleteModeParamsSchema = resolver(
  z
    .enum(['move', 'erase'])
    .default('move')
    .meta({ examples: ['move'] }),
)
export const NodeIdParamsSchema = resolver(
  z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
)
export const NodeIdsParamsSchema = resolver(
  z
    .string()
    .default('default')
    .meta({ examples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'] }),
)
export const NodeSelectParamsSchema = resolver(z.string().default('node'))
export const ParameterIdParamsSchema = resolver(
  z.string().meta({ examples: ['rudder_file_edit_header'] }),
)
export const RuleCategoryIdParamsSchema = resolver(
  z
    .uuid()
    .meta({ description: 'Rule category id', examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] }),
)
export const RuleIdParamsSchema = resolver(
  z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
)
export const SecretNameParamsSchema = resolver(z.string())
export const SettingAllowedNetworksParamsSchema = resolver(
  z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
)
export const SettingIdParamsSchema = resolver(z.string().meta({ examples: ['global_policy_mode'] }))
export const TechniqueIdParamsSchema = resolver(
  z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
)
export const TechniqueVersionParamsSchema = resolver(
  z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
)
export const UsernameParamsSchema = resolver(z.string().meta({ examples: ['JaneDoe'] }))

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
        z
          .string()
          .meta({
            examples: [
              'Start execution with config [20200218-112602-11ce4f64]\nHostname        M| State         Technique                 Component                 Key                Message 192.168.210.5   E| compliant     Common                    ncf Initialization                           Configuration library initialization was correct 192.168.210.5   E| compliant     Common                    Update                                       Policy and configuration library are already up to date. No action required. [...]\n## Summary ##################################################################### 90 components verified in 15 directives\n  => 62 components in Enforce mode\n      -> 48 compliant\n      -> 13 not-applicable\n      -> 1 error\n  => 28 components in Audit mode\n      -> 15 compliant\n      -> 3 not-applicable\n      -> 10 non-compliant\nExecution time: 8.89s ################################################################################',
            ],
          }),
      ),
    },
  },
  description: 'Agent output',
}
