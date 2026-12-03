import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AgentKeySchema = type({
  'status?': type("'certified' | 'undefined'").describe(
    'Certification status of the security token (reset to `undefined` to trust a new certificate). If `certified`, inventory signature check will be enforced',
  ),
  value: type('string').describe(
    'Certificate (or public key for <6.0 agents) used by the agent. Be careful write a "\\n" after header line and before footer line, JSON does not keep formatting in string.',
  ),
})
  .describe('Information about agent key or certificate')
  .configure({ ref: 'agent-key' })

export type AgentKey = typeof AgentKeySchema.infer

export const ApiEndpointsSchema = type(
  type({
    'endpointName?': type('string').describe(
      'The endpoint name for key and its description for value',
    ),
    'httpVerb?': 'unknown',
  }).describe(
    'objects with two fields, the first one has the endpoint name as key and its description as value, the second one has HTTP verb to use (GET, POST PUT, DELETE) as key and the supported version an API path for value.',
  ),
)
  .array()
  .configure({ ref: 'api-endpoints' })

export type ApiEndpoints = typeof ApiEndpointsSchema.infer

export const ApiVersionSchema = type({
  'all?': type(
    type({
      status: type('unknown').describe('Status of the API, either maintained or deprecated'),
      version: type('number.integer').describe('API Version'),
    }),
  )
    .array()
    .describe('List of API version and status'),
  'latest?': type('number.integer').describe('Latest API version available'),
}).configure({ ref: 'api-version' })

export type ApiVersion = typeof ApiVersionSchema.infer

export const ApiVersionsSchema = type({
  'all?': type(ApiVersionSchema).array().describe('List of API version and status'),
  'latest?': type('number.integer').describe('Latest API version available'),
}).configure({ ref: 'api-versions' })

export type ApiVersions = typeof ApiVersionsSchema.infer

export const ColorSchema = type({
  alpha: type('number >= 0 & number <= 1').describe('percentage of opacity'),
  blue: type('number >= 0 & number <= 1').describe('percentage of blue component'),
  green: type('number >= 0 & number <= 1').describe('percentage of green component'),
  red: type('number >= 0 & number <= 1').describe('percentage of red component'),
}).configure({ ref: 'color' })

export type Color = typeof ColorSchema.infer

export const LogoSchema = type({
  enable: type('boolean').describe('Whether the wide logo is displayed or not'),
}).configure({ ref: 'logo' })

export type Logo = typeof LogoSchema.infer

export const BrandingConfSchema = type({
  barColor: ColorSchema,
  displayBar: type('boolean').describe('Whether header bar is displayed or not'),
  displayBarLogin: type('boolean').describe('Whether header bar is displayed in login page or not'),
  displayLabel: type('boolean').describe("Whether header bar's label is displayed or not"),
  displayMotd: type('boolean').describe(
    'Whether the message of the day is displayed in login page or not',
  ),
  labelColor: ColorSchema,
  labelText: type('string').describe("The header bar's label title"),
  motd: type('string').describe('Message of the day in login page'),
  smallLogo: LogoSchema,
  wideLogo: LogoSchema,
}).configure({ ref: 'branding-conf' })

export type BrandingConf = typeof BrandingConfSchema.infer

export const CategorySchema = scope({
  CategorySchema: {
    id: ['string', '@', 'Category ID'],
    name: ['string', '@', "Category's name"],
    path: ['string', '@', "category's path"],
    subcategories: ['CategorySchema[]', '@', 'List of sub categories'],
  },
})
  .export()
  .CategorySchema.configure({ ref: 'category' })

export type Category = typeof CategorySchema.infer

export const CategoriesTreeSchema = type({
  id: type('string').describe('Category ID'),
  name: type('string').describe("Category's name"),
  path: type('string').describe("Category's path"),
  subcategories: type(CategorySchema).array().describe('List of sub categories'),
}).configure({ ref: 'categories-tree' })

export type CategoriesTree = typeof CategoriesTreeSchema.infer

export const ChangeRequestSchema = type({
  'acceptable?': 'boolean',
  'changes?': type({ 'rules?': type(type({ 'action?': 'string' })).array() }),
  'created by?': 'string',
  'description?': 'string',
  'id?': 'number.integer',
  'name?': 'string',
  'status?': "'Deployed' | 'Pending deployment' | 'Cancelled' | 'Pending validation' | 'Open'",
})
  .describe('Content of the change request')
  .configure({ ref: 'change-request' })

export type ChangeRequest = typeof ChangeRequestSchema.infer

export const CheckSchema = type({
  msg: type('string').describe('Message about the check'),
  name: type('string').describe('Name of the check'),
  status: type("'Critical' | 'Warning' | 'Ok'").describe('The severity status of the check'),
}).configure({ ref: 'check' })

export type Check = typeof CheckSchema.infer

export const CveCheckSchema = type({
  'cveId?': type('string').describe('CVE id'),
  'nodes?': type(type('string').describe('Node id'))
    .array()
    .describe('Id of Nodes affected by this CVE'),
  'packages?': type(
    type({
      'name?': type('string').describe('Name of the package affected'),
      'version?': type('string').describe('Version of the package affected'),
    }).describe('Packages affected by this CVE'),
  )
    .array()
    .describe('packages affected by this CVE'),
}).configure({ ref: 'cveCheck' })

export type CveCheck = typeof CveCheckSchema.infer

export const CveDetailsSchema = type({
  'cvssv2?': type({
    'baseScore?': type('number.integer').describe('CVSS V2 base score'),
    'vector?': type('string').describe('CVSS V2 vector'),
  }).describe('CVSS V2 of the CVE'),
  'cvssv3?': type({
    'baseScore?': type('number').describe('CVSS V3 base score'),
    'baseSeverity?': type("'critical' | 'high' | 'medium' | 'low' | 'none'").describe(
      'CVSS V3 Severity',
    ),
    'vector?': type('string').describe('CVSS V3 vector'),
  }).describe('CVSS V3 of the CVE'),
  'cweIds?': type(type('string').describe('id of a CWE'))
    .array()
    .describe('List of CWE (Common Weakness Enumeration) of the CVE'),
  'description?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('CVE Description'),
  'id?': type('string').describe('CVE id'),
  'lastModifiedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('last Date the CVE was modified'),
  'publishedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the CVE was published'),
}).configure({ ref: 'cveDetails' })

export type CveDetails = typeof CveDetailsSchema.infer

export const DatasourceSchema = type({
  'description?': type('string').describe('Description of the goal of the data source to create.'),
  'enabled?': type('boolean').describe('Enable or disable data source.'),
  'id?': type('string').describe('Unique identifier of the data source to create.'),
  'name?': type('string').describe('The human readable name of the data source to create.'),
  'runParameters?': type({
    'onGeneration?': type('boolean').describe(
      'Trigger a fetch at the beginning of a policy generation',
    ),
    'onNewNode?': type('boolean').describe(
      'Trigger a fetch when a new node is accepted, for that node',
    ),
    'schedule?': type({
      'type?': type("'scheduled' | 'notscheduled'").describe(
        '`scheduled` enables periodic update, `notscheduled` disables them',
      ),
    }).describe('Configure if data source should be fetch periodically'),
  }).describe('Parameters to configure when the data source is fetched to update node properties.'),
  'type?': type({
    'name?': type("'HTTP'").describe('Data source type name'),
    'parameters?': type({
      'checkSsl?': type('boolean').describe(
        'Check SSL certificate validity for https. Must be set to false for self-signed certificate',
      ),
      'headers?': type(
        type({
          'name?': type('string').describe('Name of the header'),
          'value?': type('string').describe('Value of the header'),
        }),
      )
        .array()
        .describe('Represent HTTP headers for the query. Rudder expansion available.'),
      'path?': type('string').describe(
        'JSON path (as defined in [the specification](https://github.com/jayway/JsonPath/), without the leading `$.`) to find the interesting sub-json or string/number/boolean value in the answer. Let empty to use the whole answer as value.',
      ),
      'requestMethod?': type("'GET' | 'POST'").describe('HTTP method to use to contact the URL.'),
      'requestMode?': type({
        'name?': type("'byNode'").describe('Node by node strategy'),
      }).describe('Configure the strategy used to query the HTTP data source.'),
      'requestTimeout?': type('number.integer').describe(
        'Timeout in seconds for each HTTP request',
      ),
      'url?': type('string').describe('URL to contact. Rudder expansion available.'),
    }).describe('You can use Rudder variable expansion (`${rudder.node`, `${node.properties...}`)'),
  }).describe('Define and configure data source type.'),
  'updateTimeout?': type('number.integer').describe(
    'Duration in seconds before aborting data source update. The main goal is to prevent never ending requests. If a periodicity if configured, you should set that timeout at a lower value.',
  ),
}).configure({ ref: 'datasource' })

export type Datasource = typeof DatasourceSchema.infer

export const DirectiveSchema = type({
  'displayName?': type('string').describe('Human readable name of the directive'),
  'enabled?': type('boolean').describe('Is the directive enabled'),
  'id?': type('string.uuid').describe('Directive id'),
  'longDescription?': type('string').describe(
    'Description of the technique (rendered as markdown)',
  ),
  'parameters?': type({}).describe('Directive parameters (depends on the source technique)'),
  'policyMode?': type("'enforce' | 'audit'").describe('Policy mode of the directive'),
  'priority?': type('number.integer >= 0 & number.integer <= 10').describe(
    'Directive priority. `0` has highest priority.',
  ),
  'shortDescription?': type('string').describe('One line directive description'),
  'system?': type('boolean').describe('If true it is an internal Rudder directive'),
  'tags?': type(type({ 'name?': type('string').describe('Value of the `name` key') })).array(),
  'techniqueName?': type('string').describe('Directive id'),
  'techniqueVersion?': type('string').describe('Directive id'),
}).configure({ ref: 'directive' })

export type Directive = typeof DirectiveSchema.infer

export const DirectiveNewSchema = type({
  'displayName?': type('string').describe('Human readable name of the directive'),
  'enabled?': type('boolean').describe('Is the directive enabled'),
  'id?': type('string.uuid').describe('Directive id'),
  'longDescription?': type('string').describe(
    'Description of the technique (rendered as markdown)',
  ),
  'parameters?': type({}).describe('Directive parameters (depends on the source technique)'),
  'priority?': type('number.integer >= 0 & number.integer <= 10').describe(
    'Directive priority. `0` has highest priority.',
  ),
  'shortDescription?': type('string').describe('One line directive description'),
  'source?': type('string.uuid').describe(
    'The id of the directive the clone will be based onto. If this parameter if provided,  the new directive will be a clone of this source. Other value will override values from the source.',
  ),
  'system?': type('boolean').describe('If true it is an internal Rudder directive'),
  'tags?': type(type({ 'name?': type('string').describe('Value of the `name` key') })).array(),
  'techniqueName?': type('string').describe('Directive id'),
  'techniqueVersion?': type('string').describe('Directive id'),
}).configure({ ref: 'directive-new' })

export type DirectiveNew = typeof DirectiveNewSchema.infer

export const TechniqueMethodCallSchema = type({
  'component?': type('string').describe(
    'Component is used in reporting to identify this method call. You can see it as a name',
  ),
  'condition?': type('string').describe('Condition to run this method.'),
  'disableReporting?': type('boolean').describe('Should the reporting of this method be disabled'),
  'id?': type('string').describe('Method call id'),
  'method?': type('string').describe('Id of the method called'),
  'parameters?': type(
    type({
      'name?': type('string').describe('Parameter name'),
      'value?': type('string').describe('Parameter value'),
    }),
  )
    .array()
    .describe('Parameters for this method call'),
}).configure({ ref: 'techniqueMethodCall' })

export type TechniqueMethodCall = typeof TechniqueMethodCallSchema.infer

export const TechniqueBlockSchema = scope({
  TechniqueMethodCallSchema: TechniqueMethodCallSchema,
  TechniqueBlockSchema: {
    'calls?': [
      ['TechniqueMethodCallSchema | TechniqueBlockSchema', '[]'],
      '@',
      'Method and blocks contained by this block',
    ],
    'component?': [
      'string',
      '@',
      'Component is used in reporting to identify this method call. You can see it as a name',
    ],
    'condition?': ['string', '@', 'Condition to run this method.'],
    'id?': ['string', '@', 'Method call id'],
    'reportingLogic?': {
      'type?': ['string', '@', 'kind of reporting logic'],
      'value?': ['string', '@', 'reporting value used for some reporting logic (ie focus)'],
    },
  },
})
  .export()
  .TechniqueBlockSchema.configure({ ref: 'techniqueBlock' })

export type TechniqueBlock = typeof TechniqueBlockSchema.infer

export const TechniqueParameterSchema = type({
  'description?': type('string').describe('description of this parameter'),
  'id?': type('string').describe('parameter id'),
  'mayBeEmpty?': type('boolean').describe('May the value given when creating a directive be empty'),
  'name?': type('string').describe('Parameter name'),
}).configure({ ref: 'techniqueParameter' })

export type TechniqueParameter = typeof TechniqueParameterSchema.infer

export const TechniqueResourceSchema = type({
  'name?': type('string').describe('resource name. this is the relative path to the resource'),
  'state?': type('string').describe(
    'State of the resource file. it can be a value between new, modified, deleted, untouched',
  ),
}).configure({ ref: 'techniqueResource' })

export type TechniqueResource = typeof TechniqueResourceSchema.infer

export const EditorTechniqueSchema = type({
  'calls?': type(type(TechniqueMethodCallSchema).or(TechniqueBlockSchema))
    .array()
    .describe('Method and blocks contained by this technique'),
  'category?': type('string').describe('category of this technique'),
  'description?': type('string').describe('description of this technique'),
  'id?': type('string').describe('Technique id'),
  'name?': type('string').describe('Technique name'),
  'parameters?': type(TechniqueParameterSchema).array().describe('Parameters for this technique'),
  'resources?': type(TechniqueResourceSchema).array().describe('Resources for this technique'),
  'source?': type('string').describe('Source of the technique, always editor here'),
  'version?': type('string').describe('version of this technique'),
}).configure({ ref: 'editorTechnique' })

export type EditorTechnique = typeof EditorTechniqueSchema.infer

export const GroupSchema = type({
  'description?': type('string').describe('Group description'),
  'displayName?': type('string').describe('Name of the group'),
  'dynamic?': type('boolean').describe(
    'Should the group be dynamically refreshed (if not, it is a static group)',
  ),
  'enabled?': type('boolean').describe('Enable or disable the group'),
  'groupClass?': type(
    type('string').describe(
      'Conditions defined on nodes in the groups. There is one based on the group id, and one based on the group name.',
    ),
  ).array(),
  'id?': type('string.uuid').describe('Group id'),
  'nodeIds?': type(type('string').describe('Node in the group'))
    .array()
    .describe('List of nodes in the group'),
  'properties?': type(
    type({
      name: type('string').describe('Property name'),
      value: type('unknown').describe('Property value (can be a string or JSON object)'),
    }),
  )
    .array()
    .describe('Group properties'),
  'query?': type({
    'composition?': type("'and' | 'or'").describe(
      'Boolean operator to use between each  `where` criteria.',
    ),
    'select?': type('string').describe(
      'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
    ),
    'where?': type(
      type({
        'attribute?': type('string').describe('Attribute to compare'),
        'comparator?': type('string').describe('Comparator to use'),
        'objectType?': type('string').describe('Type of the object'),
        'value?': type('string').describe('Value to compare against'),
      }),
    )
      .array()
      .describe('List of criteria'),
  }).describe('The criteria defining the group'),
}).configure({ ref: 'group' })

export type Group = typeof GroupSchema.infer

export const GroupCategorySchema = type({
  'description?': type('string').describe('Group category description'),
  'id?': type('string.uuid').describe('Group category id, only provide it when needed.'),
  name: type('string').describe('Name of the group category'),
  parent: type('string.uuid').describe('The parent category of the groups'),
}).configure({ ref: 'group-category' })

export type GroupCategory = typeof GroupCategorySchema.infer

export const GroupCategoryUpdateSchema = type({
  'description?': type('string').describe('Group category description'),
  name: type('string').describe('Name of the group category'),
  parent: type('string.uuid').describe('The parent category of the groups'),
}).configure({ ref: 'group-category-update' })

export type GroupCategoryUpdate = typeof GroupCategoryUpdateSchema.infer

export const GroupNewSchema = type({
  category: type('string.uuid').describe("Id of the new group's category"),
  'description?': type('string').describe('Group description'),
  displayName: type('string').describe('Name of the group'),
  'dynamic?': type('boolean').describe(
    'Should the group be dynamically refreshed (if not, it is a static group)',
  ),
  'enabled?': type('boolean').describe('Enable or disable the group'),
  'id?': type('string.uuid').describe('Group id, only provide it when needed.'),
  'properties?': type(
    type({
      name: type('string').describe('Property name'),
      value: type('unknown').describe('Property value (can be a string or JSON object)'),
    }),
  )
    .array()
    .describe('Group properties'),
  'query?': type({
    'composition?': type("'and' | 'or'").describe(
      'Boolean operator to use between each  `where` criteria.',
    ),
    'select?': type('string').describe(
      'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
    ),
    'where?': type(
      type({
        'attribute?': type('string').describe('Attribute to compare'),
        'comparator?': type('string').describe('Comparator to use'),
        'objectType?': type('string').describe('Type of the object'),
        'value?': type('string').describe('Value to compare against'),
      }),
    )
      .array()
      .describe('List of criteria'),
  }).describe('The criteria defining the group. If not provided, the group will be empty.'),
  'source?': type('string.uuid').describe(
    'The id of the group the clone will be based onto. If this parameter if provided,  the new group will be a clone of this source. Other value will override values from the source.',
  ),
}).configure({ ref: 'group-new' })

export type GroupNew = typeof GroupNewSchema.infer

export const GroupUpdateSchema = type({
  'category?': type('string.uuid').describe("Id of the new group's category"),
  'description?': type('string').describe('Group description'),
  'displayName?': type('string').describe('Name of the group'),
  'dynamic?': type('boolean').describe(
    'Should the group be dynamically refreshed (if not, it is a static group)',
  ),
  'enabled?': type('boolean').describe('Enable or disable the group'),
  'query?': type({
    'composition?': type("'and' | 'or'").describe(
      'Boolean operator to use between each  `where` criteria.',
    ),
    'select?': type('string').describe(
      'What kind of data we want to include. Here we can get policy servers/relay by setting `nodeAndPolicyServer`. Only used if `where` is defined.',
    ),
    'where?': type(
      type({
        'attribute?': type('string').describe('Attribute to compare'),
        'comparator?': type('string').describe('Comparator to use'),
        'objectType?': type('string').describe('Type of the object'),
        'value?': type('string').describe('Value to compare against'),
      }),
    )
      .array()
      .describe('List of criteria'),
  }).describe('The criteria defining the group. If not provided, the group will be empty.'),
}).configure({ ref: 'group-update' })

export type GroupUpdate = typeof GroupUpdateSchema.infer

export const MethodParameterSchema = type({
  constraints: type({
    allow_empty_string: type('boolean').describe('can this parameter be empty ?'),
    allow_whitespace_string: type('boolean').describe(
      'can this parameter allow trailling/ending spaces, or even a full whitespace string ?',
    ),
    max_length: type('number.integer').describe('maximum size of a parameter'),
    min_length: type('number.integer').describe('minimal size of a parameter'),
    not_regex: type('string').describe('a regexp to invalidate this parameter'),
    regex: type('string').describe('a regex to validate this parameter'),
    select: type('string[]').describe('List of items authorized for this parameter'),
  }),
  description: type('string').describe('description of this parameter'),
  name: type('string').describe('Parameter name'),
  typ: type('string').describe(
    'Type of the parameter, probably just a string for now, but can be a dsc "HereString"',
  ),
}).configure({ ref: 'methodParameter' })

export type MethodParameter = typeof MethodParameterSchema.infer

export const MethodsSchema = type({
  agents: type(type('string').describe('name of an agent'))
    .array()
    .describe('List of agents compatible with this method'),
  category: type('string').describe('category of this technique'),
  condition: type({
    'parameter?': type('string').describe('id of the parameter used to generate condition'),
    'prefix?': type('string').describe('Prefix used to generate condition'),
  }).describe('condition generated by this method'),
  deprecated: type({
    'info?': type('string').describe(
      'Information notice about the deprecation, especially how to replace it',
    ),
    'replacedBy?': type('string').describe('Id of the method replacing this method'),
  }).describe('Is this method deprecated ?'),
  desc: type('string').describe('description of this method'),
  documentation: type('string').describe('full documentation of this method'),
  id: type('string').describe('method id'),
  name: type('string').describe('method name'),
  parameters: type(MethodParameterSchema).array().describe('Parameters for this technique'),
  version: type('string').describe('version of this technique'),
})
  .describe('List of available generic methods')
  .configure({ ref: 'methods' })

export type Methods = typeof MethodsSchema.infer

export const OsSchema = type({
  fullName: type('string').describe('The long description name of the os'),
  name: type
    .enumerated(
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
    )
    .describe('For Linux, a distribution, for Windows, the commercial name'),
  'servicePack?': type('string').describe('a service pack informationnal string'),
  type: "'linux' | 'windows' | 'solaris' | 'aix' | 'freebsd' | 'unknown'",
  version: type('string').describe('A string representation of the version'),
}).configure({ ref: 'os' })

export type Os = typeof OsSchema.infer

export const TimezoneSchema = type({
  name: type('string').describe('The standard name of the timezone'),
  offset: type('string').describe('Timezone offset compared to UTC, in +/-HHMM format'),
})
  .describe('Timezone information of the node.')
  .configure({ ref: 'timezone' })

export type Timezone = typeof TimezoneSchema.infer

export const NodeAddSchema = type(
  type({
    'agentKey?': AgentKeySchema,
    hostname: type('string').describe('The fully qualified name of the node'),
    id: type('string').describe('The Rudder node unique identifier in /opt/rudder/etc/uuid.hive'),
    ipAddresses: type('string[]').describe('an array of IPs.'),
    machineType: type(
      "'vmware' | 'physical' | 'vm' | 'solariszone' | 'qemu' | 'xen' | 'aixlpar' | 'hyperv' | 'bsdjail'",
    ).describe('The kind of machine for the node (use vm for a generic VM)'),
    os: OsSchema,
    'policyMode?': type("'enforce' | 'audit'").describe(
      'The policy mode for the node. Can only be specified when status=accepted. If not specified, the default (global) mode will be used',
    ),
    'policyServerId?': type('string').describe(
      'The policy server ID for that node. By default, "root"',
    ),
    properties: type(
      type({
        name: type('string').describe('Property name'),
        value: type('unknown').describe('Property value (can be a string or JSON object)'),
      }),
    )
      .array()
      .describe('Node properties (either set by user or filled by third party sources)'),
    'state?': type(
      "'enabled' | 'ignored' | 'empty-policies' | 'initializing' | 'preparing-eol'",
    ).describe(
      'Node lifecycle state. Can only be specified when status=accepted. If not specified, enable is used',
    ),
    status: type("'accepted' | 'pending'").describe('Target status of the node'),
    'timezone?': TimezoneSchema,
  }),
)
  .array()
  .configure({ ref: 'node-add' })

export type NodeAdd = typeof NodeAddSchema.infer

export const NodeFullSchema = type({
  'accounts?': type(type('string').describe('User present on the system'))
    .array()
    .describe('User accounts declared in the node'),
  'architectureDescription?': type('string').describe(
    'Information about CPU architecture (32/64 bits)',
  ),
  'bios?': type({
    'description?': type('string').describe('System provided description of the BIOS (long name)'),
    'editor?': type('string').describe('BIOS editor'),
    'name?': type('string').describe('BIOS name'),
    'quantity?': type('number.integer').describe('Number of BIOS on the machine'),
    'releaseDate?': type('string').describe('Release date of the BIOS'),
    'version?': type('string').describe('BIOS version'),
  }).describe('BIOS information'),
  'controllers?': type(
    type({
      'description?': type('string').describe('System provided description of the controller'),
      'manufacturer?': type('string').describe('Controller manufacturer'),
      'name?': type('string').describe('Controller name'),
      'quantity?': type('number.integer').describe('Quantity of that controller'),
      'type?': type('string').describe('Controller type'),
    }),
  )
    .array()
    .describe('Physical controller information'),
  'description?': type('string').describe('A human intended description of the node (not used)'),
  'environmentVariables?': type(
    type({
      'name?': type('string').describe('Environment variable name'),
      'value?': type('string').describe('Environment variable value'),
    }),
  )
    .array()
    .describe('Environment variables defined on the node in the context of the agent'),
  'fileSystems?': type(
    type({
      'description?': type('string').describe('Description of the file system'),
      'fileCount?': type('number.integer').describe('Number of files'),
      'freeSpace?': type('number.integer').describe('Free space remaining'),
      'mountPoint?': type('string').describe('Mount point'),
      'name?': type('string').describe('Type of file system (`ext4`, `swap`, etc.)'),
      'totalSpace?': type('number.integer').describe('Total space'),
    }),
  )
    .array()
    .describe('File system declared on the node'),
  hostname: type('string').describe('Fully qualified name of the node'),
  id: type('string').describe('Unique id of the node'),
  ipAddresses: type(type('string').describe('IP of the node'))
    .array()
    .describe('IP addresses of the node (IPv4 and IPv6)'),
  'lastInventoryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Date and time of the latest generated inventory, if one is available (node time). Up to API v11, format was: "YYYY-MM-dd HH:mm"',
  ),
  'lastRunDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Date and time of the latest run, if one is available (node time). Up to API v11, format was: "YYYY-MM-dd HH:mm"',
  ),
  'machine?': type({
    'id?': type('string').describe('Rudder unique identifier for the machine'),
    'manufacturer?': type('string').describe('Information about machine manufacturer'),
    'provider?': type('string').describe('In the case of VM, the VM technology'),
    'serialNumber?': type('string').describe(
      'If available, a unique identifier provided by the machine',
    ),
    'type?': type("'Physical' | 'Virtual'").describe('Type of the machine'),
  }).describe('Information about the underlying machine'),
  managementTechnology: type(
    type({
      'capabilities?': type(
        type('string').describe(
          'Special capacities of the agent, like parsing xml or yaml, support of advanced acl, etc.',
        ),
      )
        .array()
        .describe('List of agent capabilities'),
      name: type('string').describe('Agent name'),
      'nodeKind?': type('string').describe(
        'kind of node for the management engine, like `root`, `relay`, `node`, `root-component`',
      ),
      'rootComponents?': type(
        type('string').describe('A role that node fulfills in management technology'),
      )
        .array()
        .describe('Roles fulfilled by the agent'),
      'version?': type('string').describe('Agent version'),
      value: 'unknown',
    }),
  )
    .array()
    .describe('Management agents running on the node'),
  'managementTechnologyDetails?': type({
    'cfengineKeys?': type(
      type('string').describe('Certificate (or public key for <6.0 agents) used by the agent'),
    )
      .array()
      .describe('Certificates used by the agent'),
    'cfengineUser?': type('string').describe('Local user account used by the agent'),
  }).describe('Additional information about management technology'),
  'memories?': type(
    type({
      'capacity?': type('number.integer').describe('Size of modules'),
      'caption?': type('string').describe('Manufacturer provided information about the module'),
      'description?': type('string').describe('System provided description'),
      'name?': type('string').describe('Name of the memory slot or memory module'),
      'quantity?': type('string').describe('Number of modules in that slot'),
      'serialNumber?': type('string').describe('Serial number of the module'),
      'slotNumber?': type('number.integer').describe('Slot number'),
      'speed?': type('number.integer').describe('Memory speed (frequency)'),
      'type?': type('string').describe('Memory slot type'),
    }).describe('Memory slots'),
  )
    .array()
    .describe('Memory slots'),
  'networkInterfaces?': type(
    type({
      'dhcpServer?': type('string').describe('DHCP server managing that network interface'),
      'ipAddresses?': type(type('string').describe('IP address'))
        .array()
        .describe('IP addresses of the network interface'),
      'macAddress?': type('string').describe('MAC address of the network interface'),
      'mask?': type(type('string').describe('Network interface mask')).array(),
      'name?': type('string').describe('Interface name (for ex "eth0")'),
      'speed?': type('string').describe('Information about synchronization speed'),
      'status?': type('string').describe('network interface status (enabled or not, up or down)'),
      'type?': type('string').describe('Information about the type of network interface'),
    }),
  )
    .array()
    .describe('Detailed information about registered network interfaces on the node'),
  'os?': type({
    fullName: type('string').describe('Full operating system name'),
    kernelVersion: type('string').describe('Version of the OS kernel'),
    name: type('string').describe('Operating system name (distribution on Linux, etc.)'),
    'servicePack?': type('string').describe('If relevant, the service pack of the OS'),
    type: type("'Windows' | 'Linux' | 'AIX' | 'FreeBSD'").describe('Family of the OS'),
    version: type('string').describe('OS version'),
  }).describe('Information about the operating system'),
  'policyMode?': type("'enforce' | 'audit' | 'default'").describe(
    'Rudder policy mode for the node (`default` follows the global configuration)',
  ),
  policyServerId: type('string').describe('Rudder policy server managing the node'),
  'ports?': type(
    type({
      'description?': type('string').describe('System provided description of the port'),
      'name?': type('string').describe('Port name'),
      'quantity?': type('number.integer').describe('Quantity of similar ports'),
      'type?': type('string').describe('Port type'),
    }),
  )
    .array()
    .describe('Physical port information objects'),
  'processes?': type(
    type({
      'cpuUsage?': type('number.integer').describe('CPU used by the process (at inventory time)'),
      'description?': type('string').describe('System provided description about the process'),
      'memory?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Memory allocated to the process (at inventory time)'),
      'name?': type('string').describe('Process name'),
      'pid?': type('number.integer').describe('PID of the process'),
      'started?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Started date and time of the process'),
      'tty?': type('string').describe('TTY to which the process is'),
      'user?': type('string').describe('User account who started the process'),
      'virtualMemory?': type('number.integer').describe(
        'Virtual memory allocated to the process (at inventory time)',
      ),
    }).describe('Process information'),
  )
    .array()
    .describe('Process running (at inventory time)'),
  'processors?': type(
    type({
      'arch?': type('string').describe('CPU architecture'),
      'core?': type('number.integer').describe('Number of core for that CPU'),
      'cpuid?': type('string').describe('Identifier of the CPU'),
      'description?': type('string').describe('System provided description of the CPU'),
      'externalClock?': type('string').describe('External clock used by the CPU'),
      'familyName?': type('string').describe('CPU family'),
      'manufacturer?': type('string').describe('CPU manufacturer'),
      'model?': type('number.integer').describe('CPU model'),
      'name?': type('string').describe('CPU name'),
      'quantity?': type('number.integer').describe('Number of CPU with these features'),
      'speed?': type('number.integer').describe('Speed (frequency) of the CPU'),
      'stepping?': type('number.integer').describe('Stepping or power management information'),
      'thread?': type('number.integer').describe('Number of thread by core for the CPU'),
    }),
  )
    .array()
    .describe('CPU information'),
  properties: type(
    type({
      name: type('string').describe('Property name'),
      value: type('unknown').describe('Property value (can be a string or JSON object)'),
    }),
  )
    .array()
    .describe('Node properties (either set by user or filled by third party sources)'),
  'ram?': type('number.integer').describe('Size of RAM in MB'),
  'slots?': type(
    type({
      'description?': type('string').describe('System provided description of the slots'),
      'name?': type('string').describe('Slot name or identifier'),
      'quantity?': type('number.integer').describe('Quantity of similar slots'),
      'status?': type('string').describe('Slot status (used, powered, etc)'),
    }),
  )
    .array()
    .describe('Physical extension slot information'),
  'software?': type(
    type({
      'description?': type('string').describe('A description of the software'),
      'editor?': type('string').describe('Editor of the software'),
      'license?': type({
        'description?': type('string').describe('License description'),
        'expirationDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('License expiration date'),
        'name?': type('string').describe('License name'),
        'oem?': type('string').describe('Is this an OEM license (and information)'),
        'productId?': type('string').describe('License product identifier'),
        'productKey?': type('string').describe('License key'),
      }).describe('Information about the license'),
      'name?': type('string').describe('Name of the software (as reported by the node)'),
      'releaseDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Release date of the software'),
      'version?': type('string').describe('Version of the software'),
    }),
  )
    .array()
    .describe('Software installed on the node (can have thousands items)'),
  'softwareUpdate?': type(
    type({
      'arch?': type('string').describe('CPU architecture of the update'),
      'description?': type('string').describe(
        'details about the content of the update, if available',
      ),
      'from?': type('string').describe('tool that discovered that update'),
      'ids?': type(
        type('string').describe(
          'Related identifiers, can be CVE number, vendor-specific advisory (RHSA, etc.)',
        ),
      ).array(),
      'kind?': type("'none' | 'security' | 'defect' | 'enhancement' | 'other'").describe(
        'if available, kind of patch provided by that update, else none',
      ),
      'name?': type('string').describe('name of software that can be updated'),
      'severity?': type("'critical' | 'high' | 'moderate' | 'low' | 'other'").describe(
        'if available, the severity of the update',
      ),
      'source?': type('string').describe('information about the source providing that update'),
      'version?': type('string').describe('available version for software'),
    }),
  )
    .array()
    .describe('Software that can be updated on that machine'),
  'sound?': type(
    type({
      'description?': type('string').describe('System provided description of the sound card'),
      'name?': type('string').describe('Sound card name'),
      'quantity?': type('number.integer').describe('Quantity of similar sound cards'),
    }),
  )
    .array()
    .describe('Sound card information'),
  status: type("'pending' | 'accepted' | 'deleted'").describe('Status of the node'),
  'storage?': type(
    type({
      'description?': type('string').describe('System provided information about the storage'),
      'firmware?': type('string').describe('Storage firmware information'),
      'manufacturer?': type('string').describe('Storage manufacturer'),
      'model?': type('string').describe('Storage model'),
      'name?': type('string').describe('Storage name'),
      'quantity?': type('number.integer').describe('Quantity of similar storage'),
      'serialNumber?': type('string').describe('Storage serial number'),
      'size?': type('number.integer').describe('Storage size in MB'),
      'type?': type('string').describe('Storage type'),
    }),
  )
    .array()
    .describe('Storage (disks) information objects'),
  'timezone?': type({
    name: type('string').describe('Timezone name'),
    'offset?': type('string').describe('Timezone offset to UTC'),
    value: 'unknown',
  }),
  'videos?': type(
    type({
      'chipset?': type('string').describe('information about video card chipset'),
      'description?': type('string').describe('System provided description for that video card'),
      'memory?': type('string').describe('Quantity of memory for that video card'),
      'name?': type('string').describe('Video card name'),
      'quantity?': type('number.integer').describe('Quantity of similar video cards'),
      'resolution?': type('string').describe(
        'Resolution used by that video card at inventory time',
      ),
    }),
  )
    .array()
    .describe('Video card information'),
  'virtualMachines?': type(
    type({
      'description?': type('string').describe(
        'System provided description of the hosted virtual machine',
      ),
      'memory?': type('string').describe('Memory allocated to the hosted virtual machine'),
      'name?': type('string').describe('Name of the hosted virtual machine'),
      'owner?': type('string').describe('Owner of the hosted virtual machine'),
      'status?': type('string').describe(
        'Status (up, starting, etc) of the hosted virtual machine',
      ),
      'subsystem?': type('string').describe('Technology of the hosted virtual machine'),
      'type?': type('string').describe('Type of the hosted virtual machine'),
      'uuid?': type('string').describe('Unique identifier of the hosted virtual machine'),
      'vcpu?': type('string').describe(
        'Number of virtual CPU allocated to the hosted virtual machine',
      ),
    }),
  )
    .array()
    .describe('Hosted virtual machine information'),
}).configure({ ref: 'node-full' })

export type NodeFull = typeof NodeFullSchema.infer

export const NodeInheritedPropertiesSchema = type({
  id: type('string').describe('Unique id of the node'),
  properties: type(
    type({
      'hierarchy?': type(
        type({
          'id?': type('string').describe('in the case of a group, its identifier'),
          kind: type("'global' | 'group'").describe(
            "The kind of object from which the property's value is inherited",
          ),
          'name?': type('string').describe('in the case of a group, its name'),
          value: type('string').describe(
            'a string representation of the value. If it was a json value, it will be escaped.',
          ),
        }),
      )
        .array()
        .describe(
          'A description of the inheritance hierarchy for that property, with most direct parent at head and oldest one at tail',
        ),
      name: type('string').describe('Property name'),
      'origval?': type('unknown').describe(
        'The original value (ie, before overriding and inheritance resolution) for that node',
      ),
      'provider?': type("'inherited' | 'overridden' | 'plugin name like datasources'").describe(
        'Property provider (if the property is not a simple node property)',
      ),
      value: type('unknown').describe(
        'Resolved (ie, with inheritance and overriding done) property value (can be a string or JSON object)',
      ),
    }),
  )
    .array()
    .describe('Node properties (either set by user or filled by third party sources)'),
}).configure({ ref: 'node-inherited-properties' })

export type NodeInheritedProperties = typeof NodeInheritedPropertiesSchema.infer

export const NodeSettingsSchema = type({
  'agentKey?': AgentKeySchema,
  'policyMode?': type("'audit' | 'enforce' | 'default'").describe(
    'In which mode the node will apply its configuration policy. Use `default` to use the global mode.',
  ),
  'properties?': type(
    type({
      name: type('string').describe('Property name'),
      value: type('unknown').describe('Property value (can be a string or JSON object)'),
    }),
  ).array(),
  'state?': type(
    "'enabled' | 'ignored' | 'empty-policies' | 'initializing' | 'preparing-eol'",
  ).describe(
    'The node life cycle state. See [dedicated doc](https://docs.rudder.io/reference/current/usage/advanced_node_management.html#node-lifecycle) for more information.',
  ),
}).configure({ ref: 'node-settings' })

export type NodeSettings = typeof NodeSettingsSchema.infer

export const ParameterSchema = type({
  'description?': type('string').describe('Description of the parameter'),
  id: type('string').describe('Name of the parameter'),
  'overridable?': type('boolean').describe('Is the global parameter overridable by node'),
  'value?': type('unknown').describe('Value of the parameter'),
}).configure({ ref: 'parameter' })

export type Parameter = typeof ParameterSchema.infer

export const RuleTargetSchema = type(
  "'special:all' | 'special:all_exceptPolicyServers' | 'special:all_policyServers' | 'policyServer:${policyServerId}' | 'group:${nodeGroupId}'",
)
  .describe('Node and special groups targeted by that rule')
  .configure({ ref: 'rule-target' })

export type RuleTarget = typeof RuleTargetSchema.infer

export const RuleTargetsSchema = type(
  type({
    exclude: type({ 'or?': type(RuleTargetSchema).array() }).describe(
      'list of groups to exclude from rule application',
    ),
    include: type({ 'or?': type(RuleTargetSchema).array() }).describe(
      'list of groups to include in rule application',
    ),
  }),
)
  .array()
  .describe('Node and special groups targeted by that rule')
  .configure({ ref: 'rule-targets' })

export type RuleTargets = typeof RuleTargetsSchema.infer

export const RuleSchema = type({
  'directives?': type(type('string').describe('Directive id'))
    .array()
    .describe('Directives linked to the rule'),
  'displayName?': type('string').describe('Rule name'),
  'enabled?': type('boolean').describe('Is the rule enabled'),
  'id?': type('string.uuid').describe('Rule id'),
  'longDescription?': type('string').describe('Rule documentation'),
  'shortDescription?': type('string').describe('One line rule description'),
  'system?': type('boolean').describe('If true it is an internal Rudder rule'),
  'tags?': type(type({ 'name?': type('string').describe('Value of the `name` key') })).array(),
  'targets?': RuleTargetsSchema,
}).configure({ ref: 'rule' })

export type Rule = typeof RuleSchema.infer

export const RuleCategorySchema = type({
  'description?': type('string').describe('Rules category description'),
  'id?': type('string.uuid').describe('Rule category id, only provide it when needed.'),
  name: type('string').describe('Name of the rule category'),
  parent: type('string.uuid').describe('The parent category of the rules'),
}).configure({ ref: 'rule-category' })

export type RuleCategory = typeof RuleCategorySchema.infer

export const RuleCategoryUpdateSchema = type({
  'description?': type('string').describe('Rules category description'),
  name: type('string').describe('Name of the rule category'),
  parent: type('string.uuid').describe('The parent category of the rules'),
}).configure({ ref: 'rule-category-update' })

export type RuleCategoryUpdate = typeof RuleCategoryUpdateSchema.infer

export const RuleNewSchema = type({
  'category?': type('string.uuid').describe(
    'The parent category id. If provided, the new rule will be in this parent category',
  ),
  'directives?': type(type('string').describe('Directive id'))
    .array()
    .describe('Directives linked to the rule'),
  'displayName?': type('string').describe('Rule name'),
  'enabled?': type('boolean').describe('Is the rule enabled'),
  'id?': type('string.uuid').describe('Rule id'),
  'longDescription?': type('string').describe('Rule documentation'),
  'shortDescription?': type('string').describe('One line rule description'),
  'source?': type('string.uuid').describe(
    'The id of the rule the clone will be based onto. If this parameter if provided, the new rule will be a clone of this source. Other value will override values from the source.',
  ),
  'system?': type('boolean').describe('If true it is an internal Rudder rule'),
  'tags?': type(type({ 'name?': type('string').describe('Value of the `name` key') })).array(),
  'targets?': RuleTargetsSchema,
}).configure({ ref: 'rule-new' })

export type RuleNew = typeof RuleNewSchema.infer

export const RuleWithCategorySchema = type({
  'category?': type('string.uuid').describe('The parent category id.'),
  'directives?': type(type('string').describe('Directive id'))
    .array()
    .describe('Directives linked to the rule'),
  'displayName?': type('string').describe('Rule name'),
  'enabled?': type('boolean').describe('Is the rule enabled'),
  'id?': type('string.uuid').describe('Rule id'),
  'longDescription?': type('string').describe('Rule documentation'),
  'shortDescription?': type('string').describe('One line rule description'),
  'system?': type('boolean').describe('If true it is an internal Rudder rule'),
  'tags?': type(type({ 'name?': type('string').describe('Value of the `name` key') })).array(),
  'targets?': RuleTargetsSchema,
}).configure({ ref: 'rule-with-category' })

export type RuleWithCategory = typeof RuleWithCategorySchema.infer

export const SecretsSchema = type({
  'description?': type('string').describe(
    'The description of the secret to identify it more easily',
  ),
  'name?': type('string').describe('The name of the secret used as a reference on the value'),
  'value?': type('string').describe(
    'The value of the secret it will not be exposed in the interface',
  ),
}).configure({ ref: 'secrets' })

export type Secrets = typeof SecretsSchema.infer

export const TechniquesSchema = type(EditorTechniqueSchema).array().configure({ ref: 'techniques' })

export type Techniques = typeof TechniquesSchema.infer

export const TechniquesResourcesSchema = type(
  type({
    'name?': type('string').describe("Resource's name"),
    'state?': type('string').describe('State of the resource'),
  }),
)
  .array()
  .configure({ ref: 'techniques-resources' })

export type TechniquesResources = typeof TechniquesResourcesSchema.infer

export const TechniquesRevisionsSchema = type(
  type({
    author: type('string').describe("Commit's author"),
    date: type('string').describe("Commit's date"),
    message: type('string').describe("Commit's message"),
    revision: type('string').describe('Revision ID'),
  }),
)
  .array()
  .configure({ ref: 'techniques-revisions' })

export type TechniquesRevisions = typeof TechniquesRevisionsSchema.infer

export const TechniquesVersionsSchema = type(
  type({
    'name?': type('string').describe('Technique name'),
    'versions?': type(type('string').describe('Technique version'))
      .array()
      .describe('Available versions for this technique'),
  }),
)
  .array()
  .configure({ ref: 'techniques-versions' })

export type TechniquesVersions = typeof TechniquesVersionsSchema.infer

export const UsersSchema = type({
  'isPreHahed?': type('false | true').describe(
    'If you want to provide hashed password set this property to `true` otherwise we will hash the plain password and store the hash',
  ),
  'password?': type('string').describe(
    'this password will be hashed for you if the `isPreHashed` is set on false',
  ),
  'role?': type('string[]').describe("Defined user's permissions"),
  'username?': 'string',
}).configure({ ref: 'users' })

export type Users = typeof UsersSchema.infer

export const ValidatedUserSchema = type({
  isValidated: type('boolean').describe(
    "whether the user's actions generate chanque-request or not",
  ),
  userExists: type('boolean').describe('whether the user exists in file or not'),
  username: 'string',
})
  .describe('list of users with their workflow settings')
  .configure({ ref: 'validated-user' })

export type ValidatedUser = typeof ValidatedUserSchema.infer

export const ArchiveKindParamsSchema = resolver(
  type("'full' | 'groups' | 'rules' | 'directives' | 'parameters'"),
)
export const ChangeRequestIdParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .describe('Change request id'),
)
export const ComplianceLevelParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const CompliancePercentPrecisionParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const DatasourceIdParamsSchema = resolver(type('string'))
export const DirectiveIdParamsSchema = resolver(type('string.uuid'))
export const GroupCategoryIdParamsSchema = resolver(
  type('string.uuid').describe('Group category id'),
)
export const GroupIdParamsSchema = resolver(type('string.uuid'))
export const IncludeParamsSchema = resolver(type('string'))
export const NodeCompositionParamsSchema = resolver(type("'and' | 'or'"))
export const NodeDeleteModeParamsSchema = resolver(type("'move' | 'erase'"))
export const NodeIdParamsSchema = resolver(type('string'))
export const NodeIdsParamsSchema = resolver(type('string'))
export const NodeSelectParamsSchema = resolver(type('string'))
export const ParameterIdParamsSchema = resolver(type('string'))
export const RuleCategoryIdParamsSchema = resolver(type('string.uuid').describe('Rule category id'))
export const RuleIdParamsSchema = resolver(type('string.uuid'))
export const SecretNameParamsSchema = resolver(type('string'))
export const SettingAllowedNetworksParamsSchema = resolver(type('string'))
export const SettingIdParamsSchema = resolver(type('string'))
export const TechniqueIdParamsSchema = resolver(type('string').describe('Technique ID'))
export const TechniqueVersionParamsSchema = resolver(type('string').describe('Technique version'))
export const UsernameParamsSchema = resolver(type('string'))

export const APITokensSecurityScheme = {
  description:
    'Apart for the status API, authenticating is mandatory for every request, as sensitive information like inventories or configuration rules may get exposed. It is done using a dedicated API Account, than can be created in the web interface on the \'API Accounts\' page located inside the Administration part.\n\n![API Tokens settings](assets/APISettings.png "API Tokens settings")\n\nAPI Accounts are not linked to standard user accounts, and currently give full administrative privileges: they must be secured adequately. Once you have created an API account, you get a token that will be needed to authenticate every request. This token is the API equivalent of a password, and must be secured just like a password would be.\n\nOn any call to the API, you will need to add a **X-API-Token** header to your request to authenticate:\n\n\n    curl --request GET --header "X-API-Token: yourToken" https://rudder.example.com/rudder/api/latest/rules\n\n\nIf you perform any action (creation, update, deletion) using the API, the event log generated will record the API account as the user.',
  in: 'header',
  name: 'X-API-Token',
  type: 'apiKey',
}

export const AgentOutputResponse = {
  content: { 'text/plain': { schema: resolver(type('string')) } },
  description: 'Agent output',
}
