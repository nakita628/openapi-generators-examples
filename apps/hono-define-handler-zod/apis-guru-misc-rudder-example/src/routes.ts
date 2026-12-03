import { defineHandler } from 'hono/factory'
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

export type AgentKey = z.infer<typeof AgentKeySchema>

export const ApiEndpointsSchema = z.array(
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

export type ApiEndpoints = z.infer<typeof ApiEndpointsSchema>

export const ApiVersionSchema = z.object({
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

export type ApiVersion = z.infer<typeof ApiVersionSchema>

export const ApiVersionsSchema = z.object({
  all: z
    .array(ApiVersionSchema)
    .meta({ description: 'List of API version and status' })
    .exactOptional(),
  latest: z
    .int()
    .meta({ description: 'Latest API version available', examples: [12] })
    .exactOptional(),
})

export type ApiVersions = z.infer<typeof ApiVersionsSchema>

export const ColorSchema = z.object({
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

export type Color = z.infer<typeof ColorSchema>

export const LogoSchema = z.object({
  enable: z.boolean().meta({ description: 'Whether the wide logo is displayed or not' }),
})

export type Logo = z.infer<typeof LogoSchema>

export const BrandingConfSchema = z.object({
  barColor: ColorSchema,
  displayBar: z.boolean().meta({ description: 'Whether header bar is displayed or not' }),
  displayBarLogin: z
    .boolean()
    .meta({ description: 'Whether header bar is displayed in login page or not' }),
  displayLabel: z.boolean().meta({ description: "Whether header bar's label is displayed or not" }),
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

export type BrandingConf = z.infer<typeof BrandingConfSchema>

type CategoryType = { id: string; name: string; path: string; subcategories: CategoryType[] }

export const CategorySchema: z.ZodType<CategoryType> = z.object({
  id: z.string().meta({ description: 'Category ID', examples: ['systemManagement'] }),
  name: z.string().meta({ description: "Category's name", examples: ['User Techniques'] }),
  path: z
    .string()
    .meta({ description: "category's path", examples: ['systemSettings/systemManagement'] }),
  subcategories: z
    .array(z.lazy(() => CategorySchema))
    .meta({ description: 'List of sub categories', examples: [[]] }),
})

export type Category = z.infer<typeof CategorySchema>

export const CategoriesTreeSchema = z.object({
  id: z.string().meta({ description: 'Category ID', examples: ['/'] }),
  name: z.string().meta({ description: "Category's name", examples: ['/'] }),
  path: z.string().meta({ description: "Category's path", examples: [''] }),
  subcategories: z.array(CategorySchema).meta({ description: 'List of sub categories' }),
})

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

export type ChangeRequest = z.infer<typeof ChangeRequestSchema>

export const CheckSchema = z.object({
  msg: z
    .string()
    .meta({ description: 'Message about the check', examples: ['Only 2GB of RAM left'] }),
  name: z.string().meta({ description: 'Name of the check', examples: ['RAM available'] }),
  status: z
    .enum(['Critical', 'Warning', 'Ok'])
    .meta({ description: 'The severity status of the check' }),
})

export type Check = z.infer<typeof CheckSchema>

export const CveCheckSchema = z.object({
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

export type CveCheck = z.infer<typeof CveCheckSchema>

export const CveDetailsSchema = z.object({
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

export type CveDetails = z.infer<typeof CveDetailsSchema>

export const DatasourceSchema = z.object({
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

export type Datasource = z.infer<typeof DatasourceSchema>

export const DirectiveSchema = z.object({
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

export type Directive = z.infer<typeof DirectiveSchema>

export const DirectiveNewSchema = z.object({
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

export type DirectiveNew = z.infer<typeof DirectiveNewSchema>

export const TechniqueMethodCallSchema = z.object({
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

export type TechniqueMethodCall = z.infer<typeof TechniqueMethodCallSchema>

type TechniqueBlockType = {
  calls?: (z.infer<typeof TechniqueMethodCallSchema> | TechniqueBlockType)[]
  component?: string
  condition?: string
  id?: string
  reportingLogic?: { type?: string; value?: string }
}

export const TechniqueBlockSchema: z.ZodType<TechniqueBlockType> = z.object({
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

export type TechniqueBlock = z.infer<typeof TechniqueBlockSchema>

export const TechniqueParameterSchema = z.object({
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

export type TechniqueParameter = z.infer<typeof TechniqueParameterSchema>

export const TechniqueResourceSchema = z.object({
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

export type TechniqueResource = z.infer<typeof TechniqueResourceSchema>

export const EditorTechniqueSchema = z.object({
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

export type EditorTechnique = z.infer<typeof EditorTechniqueSchema>

export const GroupSchema = z.object({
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

export type Group = z.infer<typeof GroupSchema>

export const GroupCategorySchema = z.object({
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

export type GroupCategory = z.infer<typeof GroupCategorySchema>

export const GroupCategoryUpdateSchema = z.object({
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

export type GroupCategoryUpdate = z.infer<typeof GroupCategoryUpdateSchema>

export const GroupNewSchema = z.object({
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

export type GroupNew = z.infer<typeof GroupNewSchema>

export const GroupUpdateSchema = z.object({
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

export type GroupUpdate = z.infer<typeof GroupUpdateSchema>

export const MethodParameterSchema = z.object({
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
    regex: z.string().meta({ description: 'a regex to validate this parameter', examples: ['.*'] }),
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

export type Methods = z.infer<typeof MethodsSchema>

export const OsSchema = z.object({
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

export type Os = z.infer<typeof OsSchema>

export const TimezoneSchema = z
  .object({
    name: z.string().meta({ description: 'The standard name of the timezone', examples: ['CEST'] }),
    offset: z
      .string()
      .meta({ description: 'Timezone offset compared to UTC, in +/-HHMM format', examples: [200] }),
  })
  .meta({ description: 'Timezone information of the node.' })

export type Timezone = z.infer<typeof TimezoneSchema>

export const NodeAddSchema = z.array(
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

export type NodeAdd = z.infer<typeof NodeAddSchema>

export const NodeFullSchema = z.object({
  accounts: z
    .array(z.string().meta({ description: 'User present on the system', examples: ['root'] }))
    .meta({ description: 'User accounts declared in the node' })
    .exactOptional(),
  architectureDescription: z
    .string()
    .meta({ description: 'Information about CPU architecture (32/64 bits)', examples: ['x86_64'] })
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
    .meta({ description: 'Environment variables defined on the node in the context of the agent' })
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
        .meta({ description: 'Information about machine manufacturer', examples: ['innotek GmbH'] })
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
            z.string().meta({ description: 'Network interface mask', examples: ['255.255.255.0'] }),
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
        .meta({ description: 'Version of the OS kernel', examples: ['3.10.0-957.1.3.el7.x86_64'] }),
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
    .meta({ description: 'Node properties (either set by user or filled by third party sources)' }),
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
        from: z.string().meta({ description: 'tool that discovered that update' }).exactOptional(),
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
        version: z.string().meta({ description: 'available version for software' }).exactOptional(),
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

export type NodeFull = z.infer<typeof NodeFullSchema>

export const NodeInheritedPropertiesSchema = z.object({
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
    .meta({ description: 'Node properties (either set by user or filled by third party sources)' }),
})

export type NodeInheritedProperties = z.infer<typeof NodeInheritedPropertiesSchema>

export const NodeSettingsSchema = z.object({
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

export type NodeSettings = z.infer<typeof NodeSettingsSchema>

export const ParameterSchema = z.object({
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

export type RuleTargets = z.infer<typeof RuleTargetsSchema>

export const RuleSchema = z.object({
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

export type Rule = z.infer<typeof RuleSchema>

export const RuleCategorySchema = z.object({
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

export type RuleCategory = z.infer<typeof RuleCategorySchema>

export const RuleCategoryUpdateSchema = z.object({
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

export type RuleCategoryUpdate = z.infer<typeof RuleCategoryUpdateSchema>

export const RuleNewSchema = z.object({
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

export type RuleNew = z.infer<typeof RuleNewSchema>

export const RuleWithCategorySchema = z.object({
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

export type RuleWithCategory = z.infer<typeof RuleWithCategorySchema>

export const SecretsSchema = z.object({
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

export type Secrets = z.infer<typeof SecretsSchema>

export const TechniquesSchema = z.array(EditorTechniqueSchema)

export type Techniques = z.infer<typeof TechniquesSchema>

export const TechniquesResourcesSchema = z.array(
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

export type TechniquesResources = z.infer<typeof TechniquesResourcesSchema>

export const TechniquesRevisionsSchema = z.array(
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
      .meta({ description: 'Revision ID', examples: ['6faf7e9c47f2c3a41784598b5acf2883bd4e1e08'] }),
  }),
)

export type TechniquesRevisions = z.infer<typeof TechniquesRevisionsSchema>

export const TechniquesVersionsSchema = z.array(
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

export type TechniquesVersions = z.infer<typeof TechniquesVersionsSchema>

export const UsersSchema = z.object({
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

export type ValidatedUser = z.infer<typeof ValidatedUserSchema>

export const ArchiveKindParamsSchema = z
  .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
  .meta({ examples: ['full'] })
export const ChangeRequestIdParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .meta({ description: 'Change request id', examples: [37] })
export const ComplianceLevelParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(10)
  .meta({ examples: [4] })
export const CompliancePercentPrecisionParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(2)
  .meta({ examples: [0] })
export const DatasourceIdParamsSchema = z.string().meta({ examples: ['test-data-source'] })
export const DirectiveIdParamsSchema = z
  .uuid()
  .meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })
export const GroupCategoryIdParamsSchema = z
  .uuid()
  .meta({ description: 'Group category id', examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] })
export const GroupIdParamsSchema = z
  .uuid()
  .meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })
export const IncludeParamsSchema = z
  .string()
  .default('default')
  .meta({ examples: ['minimal'] })
export const NodeCompositionParamsSchema = z
  .enum(['and', 'or'])
  .default('and')
  .meta({ examples: ['and'] })
export const NodeDeleteModeParamsSchema = z
  .enum(['move', 'erase'])
  .default('move')
  .meta({ examples: ['move'] })
export const NodeIdParamsSchema = z
  .string()
  .meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })
export const NodeIdsParamsSchema = z
  .string()
  .default('default')
  .meta({ examples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'] })
export const NodeSelectParamsSchema = z.string().default('node')
export const ParameterIdParamsSchema = z.string().meta({ examples: ['rudder_file_edit_header'] })
export const RuleCategoryIdParamsSchema = z
  .uuid()
  .meta({ description: 'Rule category id', examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'] })
export const RuleIdParamsSchema = z
  .uuid()
  .meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })
export const SecretNameParamsSchema = z.string()
export const SettingAllowedNetworksParamsSchema = z
  .string()
  .meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] })
export const SettingIdParamsSchema = z.string().meta({ examples: ['global_policy_mode'] })
export const TechniqueIdParamsSchema = z
  .string()
  .meta({ description: 'Technique ID', examples: ['userManagement'] })
export const TechniqueVersionParamsSchema = z
  .string()
  .meta({ description: 'Technique version', examples: ['6.0'] })
export const UsernameParamsSchema = z.string().meta({ examples: ['JaneDoe'] })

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
      schema: z
        .string()
        .meta({
          examples: [
            'Start execution with config [20200218-112602-11ce4f64]\nHostname        M| State         Technique                 Component                 Key                Message 192.168.210.5   E| compliant     Common                    ncf Initialization                           Configuration library initialization was correct 192.168.210.5   E| compliant     Common                    Update                                       Policy and configuration library are already up to date. No action required. [...]\n## Summary ##################################################################### 90 components verified in 15 directives\n  => 62 components in Enforce mode\n      -> 48 compliant\n      -> 13 not-applicable\n      -> 1 error\n  => 28 components in Audit mode\n      -> 15 compliant\n      -> 3 not-applicable\n      -> 10 non-compliant\nExecution time: 8.89s ################################################################################',
          ],
        }),
    },
  },
  description: 'Agent output',
}

export const getApiChangeRequestsHandler = defineHandler({
  response: z.object({
    action: z.literal('listChangeRequests').meta({ description: 'The id of the action' }),
    data: z.object({ rules: z.array(ChangeRequestSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getArchivesExportHandler = defineHandler({
  query: z.object({
    rules: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.any()),
      )
      .exactOptional(),
    directives: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.any()),
      )
      .exactOptional(),
    techniques: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.any()),
      )
      .exactOptional(),
    groups: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.any()),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all (default)', 'none', 'directives', 'techniques', 'groups'])),
      )
      .exactOptional(),
  }),
})

export const postArchivesImportHandler = defineHandler({
  form: z.object({
    archive: z
      .file()
      .meta({
        description:
          'The ZIP archive file containing policies in a conventional layout and serialization format',
      })
      .exactOptional(),
  }),
  response: z.object({
    action: z.literal('import').meta({ description: 'The id of the action' }),
    data: z
      .object({ archiveImported: z.boolean().exactOptional() })
      .meta({ description: 'Details about archive import process' }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getBrandingHandler = defineHandler({
  response: z.object({
    action: z.literal('getBrandingConf').meta({ description: 'The id of the action' }),
    data: z.object({ branding: BrandingConfSchema }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postBrandingHandler = defineHandler({
  json: BrandingConfSchema,
  response: z.object({
    action: z.literal('updateBRandingConf').meta({ description: 'The id of the action' }),
    data: z.object({ branding: BrandingConfSchema }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postBrandingReloadHandler = defineHandler({
  response: z.object({
    action: z.literal('getBrandingConf').meta({ description: 'The id of the action' }),
    data: z.object({ branding: BrandingConfSchema }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getChangeRequestsChangeRequestIdHandler = defineHandler({
  param: z.object({
    changeRequestId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Change request id', examples: [37] }),
  }),
  response: z.object({
    action: z.literal('changeRequestDetails').meta({ description: 'The id of the action' }),
    data: z.object({ rules: z.array(ChangeRequestSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postChangeRequestsChangeRequestIdHandler = defineHandler({
  param: z.object({
    changeRequestId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Change request id', examples: [37] }),
  }),
  json: z.object({
    description: z.string().meta({ description: 'Change request description' }).exactOptional(),
    name: z.string().meta({ description: 'Change request name' }).exactOptional(),
  }),
  response: z.object({
    action: z.literal('updateChangeRequest').meta({ description: 'The id of the action' }),
    data: z.object({ rules: z.array(ChangeRequestSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const deleteChangeRequestsChangeRequestIdHandler = defineHandler({
  param: z.object({
    changeRequestId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Change request id', examples: [37] }),
  }),
  response: z.object({
    action: z.literal('declineChangeRequest').meta({ description: 'The id of the action' }),
    data: z.object({ rules: z.array(ChangeRequestSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postChangeRequestsChangeRequestIdAcceptHandler = defineHandler({
  param: z.object({
    changeRequestId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Change request id', examples: [37] }),
  }),
  json: z.object({
    status: z
      .enum(['pending deployment', 'deployed'])
      .meta({ description: 'New status of the change request', examples: ['deployed'] })
      .exactOptional(),
  }),
  response: z.object({
    action: z.literal('acceptChangeRequest').meta({ description: 'The id of the action' }),
    data: z.object({ rules: z.array(ChangeRequestSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getComplianceHandler = defineHandler({
  query: z.object({
    precision: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(2)
      .meta({ examples: [0] })
      .exactOptional(),
  }),
  response: z.object({
    action: z.literal('getGlobalCompliance').meta({ description: 'The id of the action' }),
    data: z.object({
      globalCompliance: z.object({
        compliance: z
          .number()
          .meta({
            description: 'Global compliance level (`-1` when no policies are defined)',
            examples: [57],
          }),
        complianceDetails: z
          .object({
            error: z
              .float32()
              .meta({ examples: [1.32] })
              .exactOptional(),
            noReport: z
              .float32()
              .meta({ examples: [36.18] })
              .exactOptional(),
            successAlreadyOK: z
              .float32()
              .meta({ examples: [48.68] })
              .exactOptional(),
            successNotApplicable: z
              .float32()
              .meta({ examples: [5.92] })
              .exactOptional(),
            successRepaired: z
              .float32()
              .meta({ examples: [2.63] })
              .exactOptional(),
            unexpectedMissingComponent: z
              .float32()
              .meta({ examples: [2.63] })
              .exactOptional(),
            unexpectedUnknownComponent: z
              .float32()
              .meta({ examples: [2.63] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    }),
    result: z
      .enum(['success', 'error'])
      .meta({ description: 'Result of the request', examples: ['success'] }),
  }),
})

export const getComplianceNodesHandler = defineHandler({
  query: z.object({
    level: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .meta({ examples: [4] })
      .exactOptional(),
    precision: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(2)
      .meta({ examples: [0] })
      .exactOptional(),
  }),
  response: z.object({
    action: z.literal('getNodesCompliance').meta({ description: 'The id of the action' }),
    data: z.object({
      nodes: z.array(
        z.object({
          compliance: z.float32().meta({ description: 'Rule compliance level', examples: [57.43] }),
          complianceDetails: z.object({
            error: z
              .float32()
              .meta({ examples: [1.32] })
              .exactOptional(),
            noReport: z
              .float32()
              .meta({ examples: [36.18] })
              .exactOptional(),
            successAlreadyOK: z
              .float32()
              .meta({ examples: [48.68] })
              .exactOptional(),
            successNotApplicable: z
              .float32()
              .meta({ examples: [5.92] })
              .exactOptional(),
            successRepaired: z
              .float32()
              .meta({ examples: [2.63] })
              .exactOptional(),
            unexpectedMissingComponent: z
              .float32()
              .meta({ examples: [2.63] })
              .exactOptional(),
            unexpectedUnknownComponent: z
              .float32()
              .meta({ examples: [2.63] })
              .exactOptional(),
          }),
          id: z
            .uuid()
            .meta({
              description: 'id of the node',
              examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
            }),
          mode: z.enum(['full-compliance', 'changes-only', 'reports-disabled']),
        }),
      ),
    }),
    result: z
      .enum(['success', 'error'])
      .meta({ description: 'Result of the request', examples: ['success'] }),
  }),
})

export const getComplianceNodesNodeIdHandler = defineHandler({
  param: z.object({
    nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  query: z.object({
    level: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .meta({ examples: [4] })
      .exactOptional(),
    precision: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(2)
      .meta({ examples: [0] })
      .exactOptional(),
  }),
  response: z.object({
    action: z.literal('getNodeCompliance').meta({ description: 'The id of the action' }),
    data: z.object({
      nodes: z.array(
        z.object({
          compliance: z.float32().meta({ description: 'Rule compliance level', examples: [57.43] }),
          complianceDetails: z.object({
            error: z
              .float32()
              .meta({ examples: [1.32] })
              .exactOptional(),
            noReport: z
              .float32()
              .meta({ examples: [36.18] })
              .exactOptional(),
            successAlreadyOK: z
              .float32()
              .meta({ examples: [48.68] })
              .exactOptional(),
            successNotApplicable: z
              .float32()
              .meta({ examples: [5.92] })
              .exactOptional(),
            successRepaired: z
              .float32()
              .meta({ examples: [2.63] })
              .exactOptional(),
            unexpectedMissingComponent: z
              .float32()
              .meta({ examples: [2.63] })
              .exactOptional(),
            unexpectedUnknownComponent: z
              .float32()
              .meta({ examples: [2.63] })
              .exactOptional(),
          }),
          id: z
            .uuid()
            .meta({
              description: 'id of the node',
              examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
            }),
          mode: z.enum(['full-compliance', 'changes-only', 'reports-disabled']),
        }),
      ),
    }),
    result: z
      .enum(['success', 'error'])
      .meta({ description: 'Result of the request', examples: ['success'] }),
  }),
})

export const getComplianceRulesHandler = defineHandler({
  query: z.object({
    level: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .meta({ examples: [4] })
      .exactOptional(),
    precision: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(2)
      .meta({ examples: [0] })
      .exactOptional(),
  }),
  response: z.object({
    action: z.literal('getRulesCompliance').meta({ description: 'The id of the action' }),
    data: z.object({
      rules: z.array(
        z.object({
          compliance: z.float32().meta({ description: 'Rule compliance level', examples: [57.43] }),
          complianceDetails: z.object({
            error: z
              .float32()
              .meta({ examples: [1.32] })
              .exactOptional(),
            noReport: z
              .float32()
              .meta({ examples: [36.18] })
              .exactOptional(),
            successAlreadyOK: z
              .float32()
              .meta({ examples: [48.68] })
              .exactOptional(),
            successNotApplicable: z
              .float32()
              .meta({ examples: [5.92] })
              .exactOptional(),
            successRepaired: z
              .float32()
              .meta({ examples: [2.63] })
              .exactOptional(),
            unexpectedMissingComponent: z
              .float32()
              .meta({ examples: [2.63] })
              .exactOptional(),
            unexpectedUnknownComponent: z
              .float32()
              .meta({ examples: [2.63] })
              .exactOptional(),
          }),
          id: z
            .uuid()
            .meta({
              description: 'id of the rule',
              examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
            }),
          mode: z.enum(['full-compliance', 'changes-only', 'reports-disabled']),
        }),
      ),
    }),
    result: z
      .enum(['success', 'error'])
      .meta({ description: 'Result of the request', examples: ['success'] }),
  }),
})

export const getComplianceRulesRuleIdHandler = defineHandler({
  param: z.object({
    ruleId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  query: z.object({
    level: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .meta({ examples: [4] })
      .exactOptional(),
    precision: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(2)
      .meta({ examples: [0] })
      .exactOptional(),
  }),
  response: z.object({
    action: z.literal('getRuleCompliance').meta({ description: 'The id of the action' }),
    data: z.object({
      rules: z.array(
        z.object({
          compliance: z.float32().meta({ description: 'Rule compliance level', examples: [57.43] }),
          complianceDetails: z.object({
            error: z
              .float32()
              .meta({ examples: [1.32] })
              .exactOptional(),
            noReport: z
              .float32()
              .meta({ examples: [36.18] })
              .exactOptional(),
            successAlreadyOK: z
              .float32()
              .meta({ examples: [48.68] })
              .exactOptional(),
            successNotApplicable: z
              .float32()
              .meta({ examples: [5.92] })
              .exactOptional(),
            successRepaired: z
              .float32()
              .meta({ examples: [2.63] })
              .exactOptional(),
            unexpectedMissingComponent: z
              .float32()
              .meta({ examples: [2.63] })
              .exactOptional(),
            unexpectedUnknownComponent: z
              .float32()
              .meta({ examples: [2.63] })
              .exactOptional(),
          }),
          id: z
            .uuid()
            .meta({
              description: 'id of the rule',
              examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
            }),
          mode: z.enum(['full-compliance', 'changes-only', 'reports-disabled']),
        }),
      ),
    }),
    result: z
      .enum(['success', 'error'])
      .meta({ description: 'Result of the request', examples: ['success'] }),
  }),
})

export const getCveHandler = defineHandler({
  response: z.object({
    action: z.literal('getAllCve').meta({ description: 'The id of the action' }),
    data: z.object({ CVEs: z.array(CveDetailsSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postCveCheckHandler = defineHandler({
  response: z.object({
    action: z.literal('checkCVE').meta({ description: 'The id of the action' }),
    data: z.object({ cveChecks: z.array(CveCheckSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getCveCheckConfigHandler = defineHandler({
  response: z.object({
    action: z.literal('getCVECheckConfiguration').meta({ description: 'The id of the action' }),
    data: z.object({
      apiKey: z
        .string()
        .meta({ description: 'Token used by to contact the API to check CVE' })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'Url used to check CVE', examples: ['https://api.rudder.io/cve/v1/'] })
        .exactOptional(),
    }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postCveCheckConfigHandler = defineHandler({
  json: z
    .object({
      apiKey: z
        .string()
        .meta({ description: 'Token used by to contact the API to check CVE' })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'Url used to check CVE', examples: ['https://api.rudder.io/cve/v1/'] })
        .exactOptional(),
    })
    .meta({ description: 'CVE check config' }),
  response: z.object({
    action: z.literal('updateCVECheckConfiguration').meta({ description: 'The id of the action' }),
    data: z.object({
      apiKey: z
        .string()
        .meta({ description: 'Token used by to contact the API to check CVE' })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'Url used to check CVE', examples: ['https://api.rudder.io/cve/v1/'] })
        .exactOptional(),
    }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getCveCheckLastHandler = defineHandler({
  response: z.object({
    action: z.literal('getLastCVECheck').meta({ description: 'The id of the action' }),
    data: z.object({ CVEChecks: z.array(CveCheckSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postCveListHandler = defineHandler({
  json: z
    .object({
      cveIds: z
        .array(z.string().meta({ description: 'CVE id', examples: ['CVE-2019-5953'] }))
        .exactOptional(),
    })
    .meta({ description: 'cveList' }),
  response: z.object({
    action: z.literal('getCVEList').meta({ description: 'The id of the action' }),
    data: z.object({ CVEs: z.array(CveDetailsSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postCveUpdateIndexHandler = defineHandler({
  json: z
    .object({
      url: z
        .string()
        .meta({
          description: 'Url used to update CVE, will default to one set in config',
          examples: ['https://nvd.nist.gov/feeds/json/cve/1.1'],
        })
        .exactOptional(),
      years: z
        .array(
          z
            .string()
            .meta({ description: 'Year of the CVE archive to download', examples: ['2019'] }),
        )
        .exactOptional(),
    })
    .meta({ description: 'CVE update config' }),
  response: z.object({
    action: z.literal('updateCVE').meta({ description: 'The id of the action' }),
    data: z.object({ CVEs: z.int().meta({ examples: [12345] }) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postCveUpdateFsHandler = defineHandler({
  response: z.object({
    action: z.literal('readCVEfromFS').meta({ description: 'The id of the action' }),
    data: z.object({ CVEs: z.int().meta({ examples: [12345] }) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getDatasourcesHandler = defineHandler({
  response: z.object({
    action: z.literal('getAllDataSources').meta({ description: 'The id of the action' }),
    data: z.object({ datasources: z.array(DatasourceSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const putDatasourcesHandler = defineHandler({
  json: DatasourceSchema,
  response: z.object({
    action: z.literal('createDataSource').meta({ description: 'The id of the action' }),
    data: z
      .object({ datasources: z.array(DatasourceSchema) })
      .meta({ description: 'Information about the data sources' }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postDatasourcesReloadHandler = defineHandler({
  response: z.object({
    action: z.literal('ReloadAllDatasourcesAllNodes').meta({ description: 'The id of the action' }),
    data: z
      .string()
      .meta({
        examples: ['Data for all nodes, for all configured data sources are going to be updated'],
      }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postDatasourcesReloadDatasourceIdHandler = defineHandler({
  param: z.object({ datasourceId: z.string().meta({ examples: ['test-data-source'] }) }),
  response: z.object({
    action: z.literal('ReloadOneDatasourceAllNodes').meta({ description: 'The id of the action' }),
    data: z
      .string()
      .meta({
        examples: [
          "Data for all nodes, for the 'test-data-source' data source are going to be updated",
        ],
      }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getDatasourcesDatasourceIdHandler = defineHandler({
  param: z.object({ datasourceId: z.string().meta({ examples: ['test-data-source'] }) }),
  response: z.object({
    action: z.literal('getDataSource').meta({ description: 'The id of the action' }),
    data: z.object({ datasources: z.array(DatasourceSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postDatasourcesDatasourceIdHandler = defineHandler({
  param: z.object({ datasourceId: z.string().meta({ examples: ['test-data-source'] }) }),
  json: DatasourceSchema,
  response: z.object({
    action: z.literal('updateDataSource').meta({ description: 'The id of the action' }),
    data: z.object({ datasources: z.array(DatasourceSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const deleteDatasourcesDatasourceIdHandler = defineHandler({
  param: z.object({ datasourceId: z.string().meta({ examples: ['test-data-source'] }) }),
  response: z.object({
    action: z.literal('deleteDataSource').meta({ description: 'The id of the action' }),
    data: z.object({ datasources: z.array(DatasourceSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getDirectivesHandler = defineHandler({
  response: z.object({
    action: z.literal('listDirectives').meta({ description: 'The id of the action' }),
    data: z.object({ directives: z.array(DirectiveSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const putDirectivesHandler = defineHandler({
  json: DirectiveNewSchema,
  response: z.object({
    action: z.literal('createDirective').meta({ description: 'The id of the action' }),
    data: z.object({ directives: z.array(DirectiveSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getDirectivesDirectiveIdHandler = defineHandler({
  param: z.object({
    directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  response: z.object({
    action: z.literal('directiveDetails').meta({ description: 'The id of the action' }),
    data: z.object({ directives: z.array(DirectiveSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postDirectivesDirectiveIdHandler = defineHandler({
  param: z.object({
    directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  json: DirectiveSchema,
  response: z.object({
    action: z.literal('updateDirective').meta({ description: 'The id of the action' }),
    data: z.object({ directives: z.array(DirectiveSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const deleteDirectivesDirectiveIdHandler = defineHandler({
  param: z.object({
    directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  response: z.object({
    action: z.literal('deleteDirective').meta({ description: 'The id of the action' }),
    data: z.object({ directives: z.array(DirectiveSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postDirectivesDirectiveIdCheckHandler = defineHandler({
  param: z.object({
    directiveId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  json: DirectiveSchema,
  response: z.object({
    action: z.literal('checkDirective').meta({ description: 'The id of the action' }),
    data: z.object({ directives: z.array(DirectiveSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getGroupsHandler = defineHandler({
  response: z.object({
    action: z.literal('listGroups').meta({ description: 'The id of the action' }),
    data: z.object({ groups: z.array(GroupSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const putGroupsHandler = defineHandler({
  json: GroupNewSchema,
  response: z.object({
    action: z.literal('createGroup').meta({ description: 'The id of the action' }),
    data: z.object({ groups: z.array(GroupSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const putGroupsCategoriesHandler = defineHandler({
  json: GroupCategorySchema,
  response: z.object({
    action: z.literal('CreateGroupCategory').meta({ description: 'The id of the action' }),
    data: z.object({ groupCategories: z.array(GroupCategorySchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getGroupsCategoriesGroupCategoryIdHandler = defineHandler({
  param: z.object({
    groupCategoryId: z
      .uuid()
      .meta({
        description: 'Group category id',
        examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
      }),
  }),
  response: z.object({
    action: z.literal('GetGroupCategoryDetails').meta({ description: 'The id of the action' }),
    data: z.object({ groupCategories: z.array(GroupCategorySchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postGroupsCategoriesGroupCategoryIdHandler = defineHandler({
  param: z.object({
    groupCategoryId: z
      .uuid()
      .meta({
        description: 'Group category id',
        examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
      }),
  }),
  json: GroupCategoryUpdateSchema,
  response: z.object({
    action: z.literal('UpdateGroupCategory').meta({ description: 'The id of the action' }),
    data: z.object({ groupCategories: z.array(GroupCategorySchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const deleteGroupsCategoriesGroupCategoryIdHandler = defineHandler({
  param: z.object({
    groupCategoryId: z
      .uuid()
      .meta({
        description: 'Group category id',
        examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
      }),
  }),
  response: z.object({
    action: z.literal('DeleteGroupCategory').meta({ description: 'The id of the action' }),
    data: z.object({ groupCategories: z.array(GroupCategorySchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getGroupsTreeHandler = defineHandler({
  response: z.object({
    action: z.literal('GetGroupTree').meta({ description: 'The id of the action' }),
    data: z
      .object({
        groupCategories: z.object({}).meta({ description: 'Group tree', examples: [null] }),
      })
      .meta({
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
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getGroupsGroupIdHandler = defineHandler({
  param: z.object({
    groupId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  response: z.object({
    action: z.literal('groupDetails').meta({ description: 'The id of the action' }),
    data: z.object({ groups: z.array(GroupSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postGroupsGroupIdHandler = defineHandler({
  param: z.object({
    groupId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  json: GroupUpdateSchema,
  response: z.object({
    action: z.literal('updateGroup').meta({ description: 'The id of the action' }),
    data: z.object({ groups: z.array(GroupSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const deleteGroupsGroupIdHandler = defineHandler({
  param: z.object({
    groupId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  response: z.object({
    action: z.literal('deleteGroup').meta({ description: 'The id of the action' }),
    data: z.object({ groups: z.array(GroupSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postGroupsGroupIdReloadHandler = defineHandler({
  param: z.object({
    groupId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  response: z.object({
    action: z.literal('reloadGroup').meta({ description: 'The id of the action' }),
    data: z.object({ groups: z.array(GroupSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getInfoHandler = defineHandler({
  response: z.object({
    action: z.literal('apiGeneralInformations').meta({ description: 'The id of the action' }),
    data: z.object({
      availableVersions: z.array(ApiVersionsSchema),
      documentation: z.string().meta({ description: 'Link to Rudder API description' }),
      endpoints: z.array(ApiEndpointsSchema),
    }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getInfoDetailsEndpointNameHandler = defineHandler({
  param: z.object({ endpointName: z.string().meta({ examples: ['listAcceptedNodes'] }) }),
  response: z.object({
    action: z.literal('apiInformations').meta({ description: 'The id of the action' }),
    data: z.object({
      documentation: z.string().meta({ description: 'Link to Rudder API description' }),
      endpointName: z
        .string()
        .meta({ description: 'The endpoint name as key and the endpoint description as value' }),
      endpoints: z.array(
        z
          .object({ httpVerb: z.any().exactOptional(), version: ApiVersionSchema.exactOptional() })
          .meta({
            description: 'Supported path and version for that endpoint',
            examples: [
              '{\n  "listAcceptedNodes": "List all accepted nodes with configurable details level",\n  "GET": "[8,9,10,11,12,13] /nodes"\n}',
            ],
          }),
      ),
    }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getInfoSectionIdHandler = defineHandler({
  param: z.object({ sectionId: z.string().meta({ examples: ['nodes'] }) }),
  response: z.object({
    action: z.literal('apiSubInformations').meta({ description: 'The id of the action' }),
    data: z.object({
      availableVersions: z.array(ApiVersionsSchema),
      documentation: z.string().meta({ description: 'Link to Rudder API description' }),
      endpoints: z.array(ApiEndpointsSchema),
    }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getInventoriesInfoHandler = defineHandler({
  response: z.object({
    action: z.literal('queueInformation').meta({ description: 'The id of the action' }),
    data: z
      .object({
        queueMaxSize: z.int().meta({ examples: [50] }),
        queueSaturated: z
          .boolean()
          .meta({ description: 'Is the inventory queue full', examples: [false] }),
      })
      .meta({ description: 'Information about the service' }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postInventoriesUploadHandler = defineHandler({
  form: z.object({
    file: z
      .file()
      .meta({
        description:
          'The inventory file. The original file name is used to check extension, that should be .xml[.gz] or .ocs[.gz]',
      })
      .exactOptional(),
    signature: z
      .file()
      .meta({
        description:
          'The signature file. The original file name is used to check extension, that should be ${originalInventoryFileName}.sign[.gz]',
      })
      .exactOptional(),
  }),
  response: z.object({
    action: z.literal('uploadInventory').meta({ description: 'The id of the action' }),
    data: z
      .string()
      .meta({
        examples: [
          "Inventory 'file.xml' for Node 'c1bab9fc-bcf6-4d59-a397-84c8e2fc06c0' added to processing queue.",
        ],
      }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postInventoriesWatcherRestartHandler = defineHandler({
  response: z.object({
    action: z.literal('fileWatcherRestart').meta({ description: 'The id of the action' }),
    data: z.string().meta({ examples: ['Incoming inventory watcher restarted'] }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postInventoriesWatcherStartHandler = defineHandler({
  response: z.object({
    action: z.literal('fileWatcherStart').meta({ description: 'The id of the action' }),
    data: z.string().meta({ examples: ['Incoming inventory watcher started'] }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postInventoriesWatcherStopHandler = defineHandler({
  response: z.object({
    action: z.literal('fileWatcherStop').meta({ description: 'The id of the action' }),
    data: z.string().meta({ examples: ['Incoming inventory watcher stopped'] }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getMethodsHandler = defineHandler({
  response: z.object({
    action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
    data: z.object({ methods: MethodsSchema }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postMethodsReloadHandler = defineHandler({
  response: z.object({
    action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
    data: z.object({ methods: MethodsSchema }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getNodesHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .default('default')
      .meta({ examples: ['minimal'] })
      .exactOptional(),
    composition: z
      .enum(['and', 'or'])
      .default('and')
      .meta({ examples: ['and'] })
      .exactOptional(),
    select: z.string().default('node').exactOptional(),
  }),
  response: z.object({
    action: z.literal('listAcceptedNodes').meta({ description: 'The id of the action' }),
    data: z
      .object({ nodes: z.array(NodeFullSchema) })
      .meta({ description: 'Information about the nodes' }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const putNodesHandler = defineHandler({
  json: NodeAddSchema,
  response: z.object({
    action: z.literal('createNode').meta({ description: 'The id of the action' }),
    data: z.object({
      created: z.array(
        z
          .string()
          .meta({
            description: 'created nodes ID',
            examples: ['378740d3-c4a9-4474-8485-478e7e52db52'],
          }),
      ),
      failed: z.array(z.string().meta({ description: 'failed nodes ID' })),
    }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postNodesApplyPolicyHandler = defineHandler({
  response: z.object({
    action: z.literal('applyPolicyAllNodes').meta({ description: 'The id of the action' }),
    data: z.array(
      z.object({
        hostname: z
          .string()
          .meta({ description: 'Node hostname', examples: ['node.example.com'] })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Rudder id of the node',
            examples: ['249e14ac-2418-457c-a27d-1650907b13c7'],
          })
          .exactOptional(),
        result: z
          .string()
          .meta({ description: 'Result or policy application trigger', examples: ['Started'] })
          .exactOptional(),
      }),
    ),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getNodesPendingHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .default('default')
      .meta({ examples: ['minimal'] })
      .exactOptional(),
    composition: z
      .enum(['and', 'or'])
      .default('and')
      .meta({ examples: ['and'] })
      .exactOptional(),
    select: z.string().default('node').exactOptional(),
  }),
  response: z.object({
    action: z.literal('listPendingNodes').meta({ description: 'The id of the action' }),
    data: z
      .object({ nodes: z.array(NodeFullSchema) })
      .meta({ description: 'Information about the nodes' }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postNodesPendingNodeIdHandler = defineHandler({
  param: z.object({
    nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  json: z.object({
    status: z
      .enum(['accepted', 'refused'])
      .meta({ description: 'New status of the pending node', examples: ['accepted'] })
      .exactOptional(),
  }),
  response: z.object({
    action: z.literal('changePendingNodeStatus').meta({ description: 'The id of the action' }),
    data: z
      .object({ nodes: z.array(NodeFullSchema) })
      .meta({ description: 'Information about the node' }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getNodesStatusHandler = defineHandler({
  query: z.object({
    ids: z
      .string()
      .default('default')
      .meta({ examples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'] }),
  }),
  response: z.object({
    action: z.literal('getNodesStatus').meta({ description: 'The id of the action' }),
    data: z
      .object({
        nodes: z
          .array(
            z.object({
              id: z
                .string()
                .meta({
                  description: 'Unique id of the node',
                  examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
                }),
              status: z
                .enum(['pending', 'accepted', 'deleted', 'unknown'])
                .meta({ description: 'Status of the node' }),
            }),
          )
          .meta({ description: 'List of nodeId and associated status' }),
      })
      .meta({ description: 'List of nodeId and associated status' }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getNodesNodeIdHandler = defineHandler({
  param: z.object({
    nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  query: z.object({
    include: z
      .string()
      .default('default')
      .meta({ examples: ['minimal'] })
      .exactOptional(),
  }),
  response: z.object({
    action: z.literal('nodeDetails').meta({ description: 'The id of the action' }),
    data: z
      .object({ nodes: z.array(NodeFullSchema) })
      .meta({ description: 'Information about the node' }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postNodesNodeIdHandler = defineHandler({
  param: z.object({
    nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  json: NodeSettingsSchema,
  response: z.object({
    action: z.literal('updateNode').meta({ description: 'The id of the action' }),
    data: z
      .object({ nodes: z.array(NodeFullSchema) })
      .meta({ description: 'Information about the node' }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const deleteNodesNodeIdHandler = defineHandler({
  param: z.object({
    nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  query: z.object({
    mode: z
      .enum(['move', 'erase'])
      .default('move')
      .meta({ examples: ['move'] })
      .exactOptional(),
  }),
  response: z.object({
    action: z.literal('deleteNode').meta({ description: 'The id of the action' }),
    data: z
      .object({ nodes: z.array(NodeFullSchema) })
      .meta({ description: 'Information about the node' }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postNodesNodeIdApplyPolicyHandler = defineHandler({
  param: z.object({
    nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
})

export const postNodesNodeIdFetchDataHandler = defineHandler({
  param: z.object({
    nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  response: z.object({
    action: z.literal('ReloadAllDatasourcesOneNode').meta({ description: 'The id of the action' }),
    data: z
      .string()
      .meta({
        examples: [
          "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for all configured data sources, is going to be updated",
        ],
      }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postNodesNodeIdFetchDataDatasourceIdHandler = defineHandler({
  param: z.object({
    nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
    datasourceId: z.string().meta({ examples: ['test-data-source'] }),
  }),
  response: z.object({
    action: z.literal('ReloadOneDatasourceOneNode').meta({ description: 'The id of the action' }),
    data: z
      .string()
      .meta({
        examples: [
          "Data for node '4e3336f9-ace8-44d6-8d07-496ff1631b01', for ' test-data-source' data source, is going to be updated",
        ],
      }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getNodesNodeIdInheritedPropertiesHandler = defineHandler({
  param: z.object({
    nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  response: z.object({
    action: z.literal('nodeInheritedProperties').meta({ description: 'The id of the action' }),
    data: z
      .array(NodeInheritedPropertiesSchema)
      .meta({ description: 'Information about the node inherited properties' }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getParametersHandler = defineHandler({
  response: z.object({
    action: z.literal('listParameters').meta({ description: 'The id of the action' }),
    data: z.object({ parameters: z.array(ParameterSchema) }).meta({ description: 'Parameters' }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const putParametersHandler = defineHandler({
  json: ParameterSchema,
  response: z.object({
    action: z.literal('createParameter').meta({ description: 'The id of the action' }),
    data: z.object({ parameters: z.array(ParameterSchema) }).meta({ description: 'Parameters' }),
    id: z
      .string()
      .meta({ description: 'Id of the parameter', examples: ['rudder_file_edit_footer'] }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getParametersParameterIdHandler = defineHandler({
  param: z.object({ parameterId: z.string().meta({ examples: ['rudder_file_edit_header'] }) }),
  response: z.object({
    action: z.literal('parameterDetails').meta({ description: 'The id of the action' }),
    data: z.object({ parameters: z.array(ParameterSchema) }).meta({ description: 'Parameters' }),
    id: z
      .string()
      .meta({ description: 'Id of the parameter', examples: ['rudder_file_edit_footer'] }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postParametersParameterIdHandler = defineHandler({
  param: z.object({ parameterId: z.string().meta({ examples: ['rudder_file_edit_header'] }) }),
  response: z.object({
    action: z.literal('updateParameter').meta({ description: 'The id of the action' }),
    data: z.object({ parameters: z.array(ParameterSchema) }).meta({ description: 'Parameters' }),
    id: z
      .string()
      .meta({ description: 'Id of the parameter', examples: ['rudder_file_edit_footer'] }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const deleteParametersParameterIdHandler = defineHandler({
  param: z.object({ parameterId: z.string().meta({ examples: ['rudder_file_edit_header'] }) }),
  response: z.object({
    action: z.literal('deleteParameter').meta({ description: 'The id of the action' }),
    data: z.object({ parameters: z.array(ParameterSchema) }).meta({ description: 'Parameters' }),
    id: z
      .string()
      .meta({ description: 'Id of the parameter', examples: ['rudder_file_edit_footer'] }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getRulesHandler = defineHandler({
  response: z.object({
    action: z.literal('listRules').meta({ description: 'The id of the action' }),
    data: z.object({ rules: z.array(RuleSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const putRulesHandler = defineHandler({
  json: RuleNewSchema,
  response: z.object({
    action: z.literal('createRule').meta({ description: 'The id of the action' }),
    data: z.object({ rules: z.array(RuleSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const putRulesCategoriesHandler = defineHandler({
  json: RuleCategorySchema,
  response: z.object({
    action: z.literal('CreateRuleCategory').meta({ description: 'The id of the action' }),
    data: z.object({ ruleCategories: z.array(RuleCategorySchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getRulesCategoriesRuleCategoryIdHandler = defineHandler({
  param: z.object({
    ruleCategoryId: z
      .uuid()
      .meta({
        description: 'Rule category id',
        examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
      }),
  }),
  response: z.object({
    action: z.literal('GetRuleCategoryDetails').meta({ description: 'The id of the action' }),
    data: z.object({ rulesCategories: z.array(RuleCategorySchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postRulesCategoriesRuleCategoryIdHandler = defineHandler({
  param: z.object({
    ruleCategoryId: z
      .uuid()
      .meta({
        description: 'Rule category id',
        examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
      }),
  }),
  json: RuleCategoryUpdateSchema,
  response: z.object({
    action: z.literal('UpdateRuleCategory').meta({ description: 'The id of the action' }),
    data: z.object({ ruleCategories: z.array(RuleCategorySchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const deleteRulesCategoriesRuleCategoryIdHandler = defineHandler({
  param: z.object({
    ruleCategoryId: z
      .uuid()
      .meta({
        description: 'Rule category id',
        examples: ['e0a311fa-f7b2-4f9e-89a9-db517b9c6b90'],
      }),
  }),
  response: z.object({
    action: z.literal('DeleteRuleCategory').meta({ description: 'The id of the action' }),
    data: z.object({ groupCategories: z.array(RuleCategorySchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getRulesTreeHandler = defineHandler({
  response: z.object({
    action: z.literal('GetRuleTree').meta({ description: 'The id of the action' }),
    data: z
      .object({ ruleCategories: z.object({}).meta({ description: 'Rule tree', examples: [null] }) })
      .meta({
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
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getRulesRuleIdHandler = defineHandler({
  param: z.object({
    ruleId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  response: z.object({
    action: z.literal('ruleDetails').meta({ description: 'The id of the action' }),
    data: z.object({ rules: z.array(RuleSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postRulesRuleIdHandler = defineHandler({
  param: z.object({
    ruleId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  json: RuleWithCategorySchema,
  response: z.object({
    action: z.literal('updateRule').meta({ description: 'The id of the action' }),
    data: z.object({ rules: z.array(RuleWithCategorySchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const deleteRulesRuleIdHandler = defineHandler({
  param: z.object({
    ruleId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  response: z.object({
    action: z.literal('deleteRule').meta({ description: 'The id of the action' }),
    data: z.object({ rules: z.array(RuleSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postScaleoutrelayDemoteNodeIdHandler = defineHandler({
  param: z.object({
    nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  response: z.object({
    action: z.literal('demoteToNode').meta({ description: 'The id of the action' }),
    data: z
      .string()
      .meta({
        description: 'Success or error message',
        examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'],
      }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postScaleoutrelayPromoteNodeIdHandler = defineHandler({
  param: z.object({
    nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  response: z.object({
    action: z.literal('promoteToRelay').meta({ description: 'The id of the action' }),
    data: z
      .string()
      .meta({
        description: 'Success or error message',
        examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'],
      }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getSecretIndexHandler = defineHandler({
  response: z.object({
    action: z.literal('getAllSecrets').meta({ description: 'The id of the action' }),
    data: z.object({
      secrets: z
        .array(
          z.object({
            description: z
              .string()
              .meta({
                description: 'The description of the secret to identify it more easily',
                examples: ['Password of my super secret user account'],
              }),
            name: z
              .string()
              .meta({
                description: 'The name of the secret used as a reference on the value',
                examples: ['secret-password'],
              }),
          }),
        )
        .meta({ description: 'List of API version and status' }),
    }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const putSecretIndexHandler = defineHandler({
  json: SecretsSchema,
  response: z.object({
    action: z.literal('addSecret').meta({ description: 'The id of the action' }),
    data: z.object({
      secrets: z
        .array(
          z.object({
            description: z
              .string()
              .meta({
                description: 'The description of the secret to identify it more easily',
                examples: ['Password of my super secret user account'],
              }),
            name: z
              .string()
              .meta({
                description: 'The name of the secret used as a reference on the value',
                examples: ['secret-password'],
              }),
          }),
        )
        .meta({ description: 'List of API version and status' }),
    }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postSecretIndexHandler = defineHandler({
  json: SecretsSchema,
  response: z.object({
    action: z.literal('updateSecret').meta({ description: 'The id of the action' }),
    data: z.object({
      secrets: z
        .array(
          z.object({
            description: z
              .string()
              .meta({
                description: 'The description of the secret to identify it more easily',
                examples: ['Password of my super secret user account'],
              }),
            name: z
              .string()
              .meta({
                description: 'The name of the secret used as a reference on the value',
                examples: ['secret-password'],
              }),
          }),
        )
        .meta({ description: 'List of API version and status' }),
    }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getSecretNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.object({
    action: z.literal('getSecret').meta({ description: 'The id of the action' }),
    data: z.object({
      secrets: z
        .array(
          z.object({
            description: z
              .string()
              .meta({
                description: 'The description of the secret to identify it more easily',
                examples: ['Password of my super secret user account'],
              }),
            name: z
              .string()
              .meta({
                description: 'The name of the secret used as a reference on the value',
                examples: ['secret-password'],
              }),
          }),
        )
        .meta({ description: 'List of API version and status' }),
    }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const deleteSecretNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.object({
    action: z.literal('deleteSecret').meta({ description: 'The id of the action' }),
    data: z.object({
      secrets: z
        .array(
          z.object({
            description: z
              .string()
              .meta({
                description: 'The description of the secret to identify it more easily',
                examples: ['Password of my super secret user account'],
              }),
            name: z
              .string()
              .meta({
                description: 'The name of the secret used as a reference on the value',
                examples: ['secret-password'],
              }),
          }),
        )
        .meta({ description: 'List of API version and status' }),
    }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getSettingsHandler = defineHandler({
  response: z.object({
    action: z.literal('getAllSettings').meta({ description: 'The id of the action' }),
    data: z
      .object({
        settings: z.object({
          allowed_networks: z
            .array(
              z.object({
                allowed_networks: z
                  .array(
                    z
                      .string()
                      .meta({
                        description:
                          'Allowed network (`0.0.0.0/0` for no restriction `a.b.c.d/32` for one IP)',
                        examples: ['192.168.40.0/24'],
                      }),
                  )
                  .meta({ description: 'List of allowed networks' })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({ description: 'Rudder id of the policy server', examples: ['root'] })
                  .exactOptional(),
              }),
            )
            .meta({
              description: 'List of allowed networks for each policy server (root and relays)',
            })
            .exactOptional(),
          change_message_prompt: z
            .string()
            .meta({
              description: 'Explanation to display',
              examples: ['Please provide a reason for this change'],
            })
            .exactOptional(),
          display_recent_changes_graphs: z
            .boolean()
            .meta({ description: 'Display changes graphs', examples: [true] })
            .exactOptional(),
          enable_change_message: z
            .boolean()
            .meta({ description: 'Enable change audit logs', examples: [true] })
            .exactOptional(),
          enable_change_request: z
            .boolean()
            .meta({ description: 'Enable Change Requests', examples: [false] })
            .exactOptional(),
          enable_javascript_directives: z
            .string()
            .meta({ description: 'Enable script evaluation in Directives', examples: ['enabled'] })
            .exactOptional(),
          enable_self_deployment: z
            .boolean()
            .meta({ description: 'Allow self deployment', examples: [true] })
            .exactOptional(),
          enable_self_validation: z
            .boolean()
            .meta({ description: 'Allow self validation', examples: [true] })
            .exactOptional(),
          first_run_hour: z
            .int()
            .meta({ description: 'First agent run time - hour', examples: [0] })
            .exactOptional(),
          first_run_minute: z
            .int()
            .meta({ description: 'First agent run time - minute', examples: [0] })
            .exactOptional(),
          global_policy_mode: z
            .enum(['enforce', 'audit'])
            .meta({
              description: 'Define the default setting for global policy mode',
              examples: ['enforce'],
            })
            .exactOptional(),
          global_policy_mode_overridable: z
            .boolean()
            .meta({ description: 'Allow overrides on this default setting', examples: [true] })
            .exactOptional(),
          heartbeat_frequency: z
            .int()
            .meta({
              description:
                'Send heartbeat every heartbeat_frequency runs (only on **changes-only** compliance mode)',
              examples: [10],
            })
            .exactOptional(),
          mandatory_change_message: z
            .boolean()
            .meta({ description: 'Make message mandatory', examples: [false] })
            .exactOptional(),
          modified_file_ttl: z
            .int()
            .meta({ description: 'Number of days to retain modified files', examples: [7] })
            .exactOptional(),
          node_accept_duplicated_hostname: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Allow acceptation of a pending node when another one with the same hostname is already accepted',
              examples: [false],
            })
            .exactOptional(),
          node_onaccept_default_policyMode: z
            .enum(['default', 'enforce', 'audit'])
            .meta({ description: 'Default policy mode for accepted node', examples: ['default'] })
            .exactOptional(),
          node_onaccept_default_state: z
            .enum(['enabled', 'ignored', 'empty-policies', 'initializing', 'preparing-eol'])
            .meta({
              description: 'Set default state for node when they are accepted within Rudder',
              examples: ['enabled'],
            })
            .exactOptional(),
          output_file_ttl: z
            .int()
            .meta({ description: 'Number of days to retain agent output files', examples: [7] })
            .exactOptional(),
          relay_server_synchronization_method: z
            .enum(['classic', 'rsync', 'disabled'])
            .meta({
              description:
                'Method used to synchronize data between server and relays, either "classic" (agent protocol, default), "rsync" (use rsync to synchronize, that you\'ll need to be manually set up), or "disabled" (use third party system to transmit data)',
              examples: ['classic'],
            })
            .exactOptional(),
          relay_server_synchronize_policies: z
            .boolean()
            .meta({
              description:
                "If **rsync** is set as a synchronization method, use rsync to synchronize policies between Rudder server and relays. If false, you'll have to synchronize policies yourself.",
              examples: [true],
            })
            .exactOptional(),
          relay_server_synchronize_shared_files: z
            .boolean()
            .meta({
              description:
                "If **rsync** is set as a synchronization method, use rsync to synchronize shared files between Rudder server and relays. If false, you'll have to synchronize shared files yourself.",
            })
            .exactOptional(),
          reporting_mode: z
            .enum(['full-compliance', 'changes-only', 'reports-disabled'])
            .meta({ description: 'Compliance reporting mode', examples: ['full-compliance'] })
            .exactOptional(),
          require_time_synchronization: z
            .boolean()
            .meta({
              description: 'Require time synchronization between nodes and policy server',
              examples: [true],
            })
            .exactOptional(),
          rudder_compute_changes: z
            .boolean()
            .default(true)
            .meta({ description: 'Compute list of changes (repaired reports) per rule' })
            .exactOptional(),
          rudder_compute_dyngroups_max_parallelism: z
            .string()
            .default('1')
            .meta({
              description:
                'Set the parallelism to compute dynamic group, as a number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
            })
            .exactOptional(),
          rudder_generation_compute_dyngroups: z
            .boolean()
            .default(true)
            .meta({ description: 'Recompute all dynamic groups at the start of policy generation' })
            .exactOptional(),
          rudder_generation_continue_on_error: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Policy generation continues on error during NodeConfiguration evaluation',
            })
            .exactOptional(),
          rudder_generation_delay: z
            .string()
            .default('0 seconds')
            .meta({
              description:
                'Set a delay before starting policy generation, this will allow you to accumulate changes before they are deployed to Nodes, and can also lessen webapp resources needs. The value is a number followed by the time unit needed (seconds/s, minutes/m, hours/h ...), ie "5m" for 5 minutes',
            })
            .exactOptional(),
          rudder_generation_js_timeout: z
            .int()
            .default(30)
            .meta({
              description:
                'Policy generation JS evaluation of directive parameter timeout in seconds',
            })
            .exactOptional(),
          rudder_generation_max_parallelism: z
            .string()
            .default('x0.5')
            .meta({
              description:
                'Set the policy generation parallelism, either as an number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
            })
            .exactOptional(),
          rudder_generation_policy: z
            .string()
            .default('all')
            .meta({
              description:
                "Should policy generation be triggered automatically after a change (value 'all'), or should we wait until a manual launch (through api or UI, value 'onlyManual') or even no policy generation at all (value \"none\")",
            })
            .exactOptional(),
          rudder_report_protocol_default: z
            .enum(['HTTPS', 'SYSLOG'])
            .meta({ description: 'Default reporting protocol used', examples: ['HTTPS'] })
            .exactOptional(),
          rudder_save_db_compliance_details: z
            .boolean()
            .default(false)
            .meta({ description: 'Store all compliance details in database' })
            .exactOptional(),
          rudder_save_db_compliance_levels: z
            .boolean()
            .default(true)
            .meta({ description: 'Store all compliance levels in database' })
            .exactOptional(),
          rudder_verify_certificates: z
            .boolean()
            .default(false)
            .meta({ description: 'Enforce certificate validation in all HTTPS calls' })
            .exactOptional(),
          run_frequency: z
            .int()
            .meta({
              description: 'Agent run schedule - time between agent runs (in minutes)',
              examples: [5],
            })
            .exactOptional(),
          send_metrics: z
            .string()
            .meta({ description: 'Send anonymous usage statistics', examples: ['not defined'] })
            .exactOptional(),
          splay_time: z
            .int()
            .meta({
              description: 'Maximum delay after scheduled run time (random interval)',
              examples: [5],
            })
            .exactOptional(),
          unexpected_unbound_var_values: z
            .boolean()
            .default(true)
            .meta({
              description:
                'Allows multiple reports for configuration based on a multivalued variable',
            })
            .exactOptional(),
        }),
      })
      .meta({ description: 'Information about the setting' }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getSettingsAllowedNetworksNodeIdHandler = defineHandler({
  param: z.object({
    nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  response: z.object({
    action: z.literal('getAllowedNetworks').meta({ description: 'The id of the action' }),
    data: z
      .object({
        settings: z.object({
          allowed_networks: z
            .array(z.any())
            .meta({
              description: 'Array of allowed networks',
              examples: [['162.168.1.0/24', '192.168.2.0/24']],
            }),
        }),
      })
      .meta({ description: 'Information about the allowed_networks settings' }),
    id: z.string().meta({ description: 'Target policy server ID', examples: ['root'] }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postSettingsAllowedNetworksNodeIdHandler = defineHandler({
  param: z.object({
    nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  json: z.object({
    value: z
      .object({})
      .meta({ description: 'New value of the allowed networks', examples: ['enforce'] })
      .exactOptional(),
  }),
  response: z.object({
    action: z.literal('modifyAllowedNetworks').meta({ description: 'The id of the action' }),
    data: z
      .looseObject({
        allowed_networks: z
          .array(z.any())
          .meta({
            description: 'Array of allowed networks',
            examples: [['162.168.1.0/24', '192.168.2.0/24']],
          })
          .exactOptional(),
      })
      .refine((val) => ['settings'].every((key) => key in val))
      .meta({ description: 'Information about the allowed_networks settings' }),
    id: z.string().meta({ description: 'The id of the modified node' }).exactOptional(),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postSettingsAllowedNetworksNodeIdDiffHandler = defineHandler({
  param: z.object({
    nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
  }),
  json: z.object({
    allowed_networks: z
      .object({
        add: z
          .array(z.any())
          .meta({
            description: 'List of networks to add to existing allowed networks for that server',
            examples: [['192.168.2.0/24', '192.168.0.0/16']],
          })
          .exactOptional(),
        delete: z
          .array(z.any())
          .meta({
            description:
              'List of networks to remove from existing allowed networks for that server',
            examples: [['162.168.1.0/24']],
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    action: z.literal('modifySetting').meta({ description: 'The id of the action' }),
    data: z
      .looseObject({
        allowed_networks: z
          .array(z.any())
          .meta({
            description: 'Array of allowed networks',
            examples: [['192.168.2.0/24', '192.168.0.0/16']],
          })
          .exactOptional(),
      })
      .refine((val) => ['settings'].every((key) => key in val))
      .meta({ description: 'Information about the allowed_networks settings' }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getSettingsSettingIdHandler = defineHandler({
  param: z.object({ settingId: z.string().meta({ examples: ['global_policy_mode'] }) }),
  response: z.object({
    action: z.literal('getSetting').meta({ description: 'The id of the action' }),
    data: z
      .looseObject({
        settingId: z
          .string()
          .meta({ description: 'Id and value of the property', examples: ['value'] })
          .exactOptional(),
      })
      .refine((val) => ['settings'].every((key) => key in val))
      .meta({ description: 'Information about the setting' }),
    id: z.string().meta({ description: 'Id of the setting', examples: ['global_policy_mode'] }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postSettingsSettingIdHandler = defineHandler({
  param: z.object({ settingId: z.string().meta({ examples: ['global_policy_mode'] }) }),
  json: z.object({
    value: z
      .string()
      .meta({ description: 'New value of the setting', examples: ['enforce'] })
      .exactOptional(),
  }),
  response: z.object({
    action: z.literal('modifySetting').meta({ description: 'The id of the action' }),
    data: z
      .looseObject({
        settingId: z
          .string()
          .meta({ description: 'Id and value of the property', examples: ['value'] })
          .exactOptional(),
      })
      .refine((val) => ['settings'].every((key) => key in val))
      .meta({ description: 'Information about the setting' }),
    id: z.string().meta({ description: 'Id of the setting', examples: ['global_policy_mode'] }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getStatusHandler = defineHandler({})

export const getSystemArchivesArchiveKindHandler = defineHandler({
  param: z.object({
    archiveKind: z
      .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
      .meta({ examples: ['full'] }),
  }),
  response: z.object({
    action: z
      .enum([
        'archiveFull',
        'archiveGroups',
        'archiveRules',
        'archiveDirectives',
        'archiveParameters',
      ])
      .meta({ description: 'The kind of the archive', examples: ['archiveFull'] }),
    data: z.object({
      full: z.array(
        z.object({
          commiter: z.string().meta({ examples: ['Rudder system account'] }),
          gitCommit: z.string().meta({ examples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'] }),
          id: z.string().meta({ examples: ['2019-09-17_16-06-15.255'] }),
        }),
      ),
    }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postSystemArchivesArchiveKindHandler = defineHandler({
  param: z.object({
    archiveKind: z
      .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
      .meta({ examples: ['full'] }),
  }),
  response: z.object({
    action: z
      .enum([
        'archiveFull',
        'archiveGroups',
        'archiveRules',
        'archiveDirectives',
        'archiveParameters',
      ])
      .meta({ description: 'The kind of the archive', examples: ['archiveFull'] }),
    data: z.object({
      full: z.object({
        commiter: z.string().meta({ examples: ['Rudder system account'] }),
        gitCommit: z.string().meta({ examples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'] }),
        id: z.string().meta({ examples: ['2019-09-17_16-06-15.255'] }),
      }),
    }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postSystemArchivesArchiveKindRestoreArchiveRestoreKindHandler = defineHandler({
  param: z.object({
    archiveKind: z
      .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
      .meta({ examples: ['full'] }),
    archiveRestoreKind: z
      .enum(['latestArchive', 'latestCommit', 'archive ID'])
      .meta({
        description:
          'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
        examples: ['latestCommit'],
      }),
  }),
  response: z.object({
    action: z
      .enum([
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
      ])
      .meta({
        description: 'The kind of the archive',
        examples: ['archirestoreFullLatestCommitveFull'],
      }),
    data: z.object({
      directive: z
        .string()
        .meta({ examples: ['Started'] })
        .exactOptional(),
      full: z
        .string()
        .meta({ examples: ['Started'] })
        .exactOptional(),
      groups: z
        .string()
        .meta({ examples: ['Started'] })
        .exactOptional(),
      parameters: z
        .string()
        .meta({ examples: ['Started'] })
        .exactOptional(),
      rules: z
        .string()
        .meta({ examples: ['Started'] })
        .exactOptional(),
    }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getSystemArchivesArchiveKindZipCommitIdHandler = defineHandler({
  param: z.object({
    archiveKind: z
      .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
      .meta({ examples: ['full'] }),
    commitId: z.string(),
  }),
})

export const getSystemHealthcheckHandler = defineHandler({
  response: z.object({
    action: z.literal('getHealthcheckResult').meta({ description: 'The id of the action' }),
    data: z.array(CheckSchema),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getSystemInfoHandler = defineHandler({
  response: z.object({
    action: z.literal('getSystemInfo').meta({ description: 'The id of the action' }),
    data: z
      .object({
        rudder: z.object({
          'build-time': z.iso.date().meta({ examples: ['2019-03-25T10:11:23Z'] }),
          'full-version': z.string().meta({ examples: ['6.0.4'] }),
          'major-version': z.string().meta({ examples: ['6.0'] }),
        }),
      })
      .meta({ description: 'Information about the service' }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postSystemMaintenancePurgeSoftwareHandler = defineHandler({
  response: z.object({
    action: z.literal('purgeSoftware').meta({ description: 'The id of the action' }),
    data: z.array(z.string().meta({ description: 'a success message.' })),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postSystemRegeneratePoliciesHandler = defineHandler({
  response: z.object({
    action: z.literal('regeneratePolicies').meta({ description: 'The id of the action' }),
    data: z.object({ policies: z.literal('Started') }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postSystemReloadHandler = defineHandler({
  response: z.object({
    action: z.literal('reloadAll').meta({ description: 'The id of the action' }),
    data: z.object({ groups: z.literal('Started'), techniques: z.literal('Started') }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postSystemReloadGroupsHandler = defineHandler({
  response: z.object({
    action: z.literal('reloadGroups').meta({ description: 'The id of the action' }),
    data: z.object({ groups: z.literal('Started') }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postSystemReloadTechniquesHandler = defineHandler({
  response: z.object({
    action: z.literal('reloadTechniques').meta({ description: 'The id of the action' }),
    data: z.object({ techniques: z.literal('Started') }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getSystemStatusHandler = defineHandler({
  response: z.object({
    action: z.literal('getStatus').meta({ description: 'The id of the action' }),
    data: z
      .object({ global: z.literal('OK').exactOptional() })
      .meta({ description: 'Status of the service' }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postSystemUpdatePoliciesHandler = defineHandler({
  response: z.object({
    action: z.literal('updatePolicies').meta({ description: 'The id of the action' }),
    data: z.object({ policies: z.literal('Started') }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getTechniquesHandler = defineHandler({
  response: z.object({
    action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
    data: z.object({ techniques: TechniquesSchema }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const putTechniquesHandler = defineHandler({
  json: TechniquesSchema,
  response: z.object({
    action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
    data: z.object({ techniques: z.object({ technique: EditorTechniqueSchema }) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getTechniquesCategoriesHandler = defineHandler({
  response: z.object({
    action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
    data: z.object({ techniqueCategories: CategoriesTreeSchema }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postTechniquesReloadHandler = defineHandler({
  response: z.object({
    action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
    data: z.object({ techniques: TechniquesSchema }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getTechniquesVersionsHandler = defineHandler({
  response: z.object({
    action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
    data: z.object({ techniques: TechniquesVersionsSchema }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getTechniquesTechniqueIdHandler = defineHandler({
  param: z.object({
    techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
  }),
  response: z.object({
    action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
    data: z.object({ techniques: z.array(z.object({ JREditorTechnique: EditorTechniqueSchema })) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getTechniquesTechniqueIdDirectivesHandler = defineHandler({
  param: z.object({
    techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
  }),
  response: z.object({
    action: z.literal('listTechniquesDirectives').meta({ description: 'The id of the action' }),
    data: z.object({ directives: z.array(DirectiveSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getTechniquesTechniqueIdTechniqueVersionHandler = defineHandler({
  param: z.object({
    techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
    techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
  }),
  response: z.object({
    action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
    data: z.object({ techniques: z.array(z.object({ JREditorTechnique: EditorTechniqueSchema })) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postTechniquesTechniqueIdTechniqueVersionHandler = defineHandler({
  param: z.object({
    techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
    techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
  }),
  json: TechniquesSchema,
  response: z.object({
    action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
    data: z.object({ techniques: z.object({ technique: EditorTechniqueSchema }) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const deleteTechniquesTechniqueIdTechniqueVersionHandler = defineHandler({
  param: z.object({
    techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
    techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
  }),
  response: z.object({
    action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
    data: z
      .looseObject({
        techniques: z
          .object({
            id: z.string().meta({ description: 'Deleted technique ID', examples: ['foo'] }),
            version: z.string().meta({ description: 'Deleted technique version', examples: [1] }),
          })
          .exactOptional(),
      })
      .refine((val) => ['resources'].every((key) => key in val)),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getTechniquesTechniqueIdTechniqueVersionDirectivesHandler = defineHandler({
  param: z.object({
    techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
    techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
  }),
  response: z.object({
    action: z.literal('listTechniqueDirectives').meta({ description: 'The id of the action' }),
    data: z.object({ directives: z.array(DirectiveSchema) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getTechniquesTechniqueIdTechniqueVersionResourcesHandler = defineHandler({
  param: z.object({
    techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
    techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
  }),
  response: z.object({
    action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
    data: z.object({ resources: TechniquesResourcesSchema }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getTechniquesTechniqueIdTechniqueVersionRevisionsHandler = defineHandler({
  param: z.object({
    techniqueId: z.string().meta({ description: 'Technique ID', examples: ['userManagement'] }),
    techniqueVersion: z.string().meta({ description: 'Technique version', examples: ['6.0'] }),
  }),
  response: z.object({
    action: z.literal('listTechniques').meta({ description: 'The id of the action' }),
    data: z.object({ techniques: TechniquesRevisionsSchema }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postUsermanagementHandler = defineHandler({
  json: UsersSchema,
  response: z.object({
    action: z.literal('addUser').meta({ description: 'The id of the action' }),
    data: z.object({
      addedUser: z.object({
        password: z
          .string()
          .meta({
            description:
              'this password will be hashed for you if the `isPreHashed` is set on false',
            examples: ['passwdWillBeStoredHashed'],
          })
          .exactOptional(),
        role: z
          .array(z.string().meta({ examples: ['user'] }))
          .meta({ description: "defined user's permissions" })
          .exactOptional(),
        username: z
          .string()
          .meta({ examples: ['John Doe'] })
          .exactOptional(),
      }),
    }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getUsermanagementRolesHandler = defineHandler({
  response: z.object({
    action: z.literal('getRole').meta({ description: 'The id of the action' }),
    data: z.array(
      z.object({
        id: z
          .enum(['inventory', 'compliance', 'administrator', 'etc'])
          .meta({ description: 'Name of the role' }),
        rights: z
          .array(z.enum(['node_read', 'userAccount_all']))
          .meta({ description: "Role's rights" }),
      }),
    ),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postUsermanagementUpdateUsernameHandler = defineHandler({
  param: z.object({ username: z.string().meta({ examples: ['JaneDoe'] }) }),
  json: UsersSchema,
  response: z.object({
    action: z.literal('updateUser').meta({ description: 'The id of the action' }),
    data: z.object({
      updatedUser: z.object({
        password: z.string().meta({ description: 'New password given', examples: ['Titi'] }),
        role: z
          .array(z.string().meta({ examples: ['user'] }))
          .meta({ description: "defined user's permissions" }),
        username: z.string().meta({ description: 'New Username', examples: ['Titi'] }),
      }),
    }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getUsermanagementUsersHandler = defineHandler({
  response: z.object({
    action: z.literal('getUserInfo').meta({ description: 'The id of the action' }),
    data: z.object({
      digest: z.enum(['BCRYPT', 'SHA512', 'SHA256', 'SHA1', 'MD5']),
      users: z.array(UsersSchema),
    }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getUsermanagementUsersReloadHandler = defineHandler({
  response: z.object({
    action: z.literal('reloadUserConf').meta({ description: 'The id of the action' }),
    data: z.object({ reload: z.object({ status: z.string().meta({ examples: ['Done'] }) }) }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const deleteUsermanagementUsernameHandler = defineHandler({
  param: z.object({ username: z.string().meta({ examples: ['JaneDoe'] }) }),
  response: z.object({
    action: z.literal('deleteUser').meta({ description: 'The id of the action' }),
    data: z.object({
      deletedUser: z.object({
        username: z
          .string()
          .meta({ description: 'Username of the deleted user', examples: ['Toto'] }),
      }),
    }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const getUsersHandler = defineHandler({
  response: z.object({
    action: z.literal('listUsers').meta({ description: 'The id of the action' }),
    data: z.array(ValidatedUserSchema),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const postValidatedUsersHandler = defineHandler({
  json: z.object({
    validatedUsers: z
      .array(z.string().meta({ examples: ['John Do'] }))
      .meta({ description: 'list of user to put in validated list' }),
  }),
  response: z.object({
    action: z.literal('addUser').meta({ description: 'The id of the action' }),
    data: ValidatedUserSchema,
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})

export const deleteValidatedUsersUsernameHandler = defineHandler({
  param: z.object({ username: z.string().meta({ examples: ['JaneDoe'] }) }),
  response: z.object({
    action: z.literal('listUsers').meta({ description: 'The id of the action' }),
    data: z
      .string()
      .meta({ description: 'the user removed from validated list', examples: ['John Do'] }),
    result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
  }),
})
