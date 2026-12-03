import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AgentKeySchema = type({
  'status?': type("'certified' | 'undefined'").describe(
    'Certification status of the security token (reset to `undefined` to trust a new certificate). If `certified`, inventory signature check will be enforced',
  ),
  value: type('string').describe(
    'Certificate (or public key for <6.0 agents) used by the agent. Be careful write a "\\n" after header line and before footer line, JSON does not keep formatting in string.',
  ),
}).describe('Information about agent key or certificate')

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
).array()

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
})

export type ApiVersion = typeof ApiVersionSchema.infer

export const ApiVersionsSchema = type({
  'all?': type(ApiVersionSchema).array().describe('List of API version and status'),
  'latest?': type('number.integer').describe('Latest API version available'),
})

export type ApiVersions = typeof ApiVersionsSchema.infer

export const ColorSchema = type({
  alpha: type('number >= 0 & number <= 1').describe('percentage of opacity'),
  blue: type('number >= 0 & number <= 1').describe('percentage of blue component'),
  green: type('number >= 0 & number <= 1').describe('percentage of green component'),
  red: type('number >= 0 & number <= 1').describe('percentage of red component'),
})

export type Color = typeof ColorSchema.infer

export const LogoSchema = type({
  enable: type('boolean').describe('Whether the wide logo is displayed or not'),
})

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
})

export type BrandingConf = typeof BrandingConfSchema.infer

export const CategorySchema = scope({
  CategorySchema: {
    id: ['string', '@', 'Category ID'],
    name: ['string', '@', "Category's name"],
    path: ['string', '@', "category's path"],
    subcategories: ['CategorySchema[]', '@', 'List of sub categories'],
  },
}).export().CategorySchema

export type Category = typeof CategorySchema.infer

export const CategoriesTreeSchema = type({
  id: type('string').describe('Category ID'),
  name: type('string').describe("Category's name"),
  path: type('string').describe("Category's path"),
  subcategories: type(CategorySchema).array().describe('List of sub categories'),
})

export type CategoriesTree = typeof CategoriesTreeSchema.infer

export const ChangeRequestSchema = type({
  'acceptable?': 'boolean',
  'changes?': type({ 'rules?': type(type({ 'action?': 'string' })).array() }),
  'created by?': 'string',
  'description?': 'string',
  'id?': 'number.integer',
  'name?': 'string',
  'status?': "'Deployed' | 'Pending deployment' | 'Cancelled' | 'Pending validation' | 'Open'",
}).describe('Content of the change request')

export type ChangeRequest = typeof ChangeRequestSchema.infer

export const CheckSchema = type({
  msg: type('string').describe('Message about the check'),
  name: type('string').describe('Name of the check'),
  status: type("'Critical' | 'Warning' | 'Ok'").describe('The severity status of the check'),
})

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
})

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
})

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
})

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
})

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
})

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
})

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
}).export().TechniqueBlockSchema

export type TechniqueBlock = typeof TechniqueBlockSchema.infer

export const TechniqueParameterSchema = type({
  'description?': type('string').describe('description of this parameter'),
  'id?': type('string').describe('parameter id'),
  'mayBeEmpty?': type('boolean').describe('May the value given when creating a directive be empty'),
  'name?': type('string').describe('Parameter name'),
})

export type TechniqueParameter = typeof TechniqueParameterSchema.infer

export const TechniqueResourceSchema = type({
  'name?': type('string').describe('resource name. this is the relative path to the resource'),
  'state?': type('string').describe(
    'State of the resource file. it can be a value between new, modified, deleted, untouched',
  ),
})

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
})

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
})

export type Group = typeof GroupSchema.infer

export const GroupCategorySchema = type({
  'description?': type('string').describe('Group category description'),
  'id?': type('string.uuid').describe('Group category id, only provide it when needed.'),
  name: type('string').describe('Name of the group category'),
  parent: type('string.uuid').describe('The parent category of the groups'),
})

export type GroupCategory = typeof GroupCategorySchema.infer

export const GroupCategoryUpdateSchema = type({
  'description?': type('string').describe('Group category description'),
  name: type('string').describe('Name of the group category'),
  parent: type('string.uuid').describe('The parent category of the groups'),
})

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
})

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
})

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
})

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
}).describe('List of available generic methods')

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
})

export type Os = typeof OsSchema.infer

export const TimezoneSchema = type({
  name: type('string').describe('The standard name of the timezone'),
  offset: type('string').describe('Timezone offset compared to UTC, in +/-HHMM format'),
}).describe('Timezone information of the node.')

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
).array()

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
})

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
})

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
})

export type NodeSettings = typeof NodeSettingsSchema.infer

export const ParameterSchema = type({
  'description?': type('string').describe('Description of the parameter'),
  id: type('string').describe('Name of the parameter'),
  'overridable?': type('boolean').describe('Is the global parameter overridable by node'),
  'value?': type('unknown').describe('Value of the parameter'),
})

export type Parameter = typeof ParameterSchema.infer

export const RuleTargetSchema = type(
  "'special:all' | 'special:all_exceptPolicyServers' | 'special:all_policyServers' | 'policyServer:${policyServerId}' | 'group:${nodeGroupId}'",
).describe('Node and special groups targeted by that rule')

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
})

export type Rule = typeof RuleSchema.infer

export const RuleCategorySchema = type({
  'description?': type('string').describe('Rules category description'),
  'id?': type('string.uuid').describe('Rule category id, only provide it when needed.'),
  name: type('string').describe('Name of the rule category'),
  parent: type('string.uuid').describe('The parent category of the rules'),
})

export type RuleCategory = typeof RuleCategorySchema.infer

export const RuleCategoryUpdateSchema = type({
  'description?': type('string').describe('Rules category description'),
  name: type('string').describe('Name of the rule category'),
  parent: type('string.uuid').describe('The parent category of the rules'),
})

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
})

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
})

export type RuleWithCategory = typeof RuleWithCategorySchema.infer

export const SecretsSchema = type({
  'description?': type('string').describe(
    'The description of the secret to identify it more easily',
  ),
  'name?': type('string').describe('The name of the secret used as a reference on the value'),
  'value?': type('string').describe(
    'The value of the secret it will not be exposed in the interface',
  ),
})

export type Secrets = typeof SecretsSchema.infer

export const TechniquesSchema = type(EditorTechniqueSchema).array()

export type Techniques = typeof TechniquesSchema.infer

export const TechniquesResourcesSchema = type(
  type({
    'name?': type('string').describe("Resource's name"),
    'state?': type('string').describe('State of the resource'),
  }),
).array()

export type TechniquesResources = typeof TechniquesResourcesSchema.infer

export const TechniquesRevisionsSchema = type(
  type({
    author: type('string').describe("Commit's author"),
    date: type('string').describe("Commit's date"),
    message: type('string').describe("Commit's message"),
    revision: type('string').describe('Revision ID'),
  }),
).array()

export type TechniquesRevisions = typeof TechniquesRevisionsSchema.infer

export const TechniquesVersionsSchema = type(
  type({
    'name?': type('string').describe('Technique name'),
    'versions?': type(type('string').describe('Technique version'))
      .array()
      .describe('Available versions for this technique'),
  }),
).array()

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
})

export type Users = typeof UsersSchema.infer

export const ValidatedUserSchema = type({
  isValidated: type('boolean').describe(
    "whether the user's actions generate chanque-request or not",
  ),
  userExists: type('boolean').describe('whether the user exists in file or not'),
  username: 'string',
}).describe('list of users with their workflow settings')

export type ValidatedUser = typeof ValidatedUserSchema.infer

export const ArchiveKindParamsSchema = type(
  "'full' | 'groups' | 'rules' | 'directives' | 'parameters'",
)
export const ChangeRequestIdParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .describe('Change request id')
export const ComplianceLevelParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const CompliancePercentPrecisionParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const DatasourceIdParamsSchema = type('string')
export const DirectiveIdParamsSchema = type('string.uuid')
export const GroupCategoryIdParamsSchema = type('string.uuid').describe('Group category id')
export const GroupIdParamsSchema = type('string.uuid')
export const IncludeParamsSchema = type('string')
export const NodeCompositionParamsSchema = type("'and' | 'or'")
export const NodeDeleteModeParamsSchema = type("'move' | 'erase'")
export const NodeIdParamsSchema = type('string')
export const NodeIdsParamsSchema = type('string')
export const NodeSelectParamsSchema = type('string')
export const ParameterIdParamsSchema = type('string')
export const RuleCategoryIdParamsSchema = type('string.uuid').describe('Rule category id')
export const RuleIdParamsSchema = type('string.uuid')
export const SecretNameParamsSchema = type('string')
export const SettingAllowedNetworksParamsSchema = type('string')
export const SettingIdParamsSchema = type('string')
export const TechniqueIdParamsSchema = type('string').describe('Technique ID')
export const TechniqueVersionParamsSchema = type('string').describe('Technique version')
export const UsernameParamsSchema = type('string')

export const APITokensSecurityScheme = {
  description:
    'Apart for the status API, authenticating is mandatory for every request, as sensitive information like inventories or configuration rules may get exposed. It is done using a dedicated API Account, than can be created in the web interface on the \'API Accounts\' page located inside the Administration part.\n\n![API Tokens settings](assets/APISettings.png "API Tokens settings")\n\nAPI Accounts are not linked to standard user accounts, and currently give full administrative privileges: they must be secured adequately. Once you have created an API account, you get a token that will be needed to authenticate every request. This token is the API equivalent of a password, and must be secured just like a password would be.\n\nOn any call to the API, you will need to add a **X-API-Token** header to your request to authenticate:\n\n\n    curl --request GET --header "X-API-Token: yourToken" https://rudder.example.com/rudder/api/latest/rules\n\n\nIf you perform any action (creation, update, deletion) using the API, the event log generated will record the API account as the user.',
  in: 'header',
  name: 'X-API-Token',
  type: 'apiKey',
}

export const AgentOutputResponse = {
  content: { 'text/plain': { schema: type('string') } },
  description: 'Agent output',
}

export const getApiChangeRequestsHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'listChangeRequests'").describe('The id of the action'),
      data: type({ rules: type(ChangeRequestSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getArchivesExportHandler = defineHandler({
  query: {
    '~standard': type({
      'rules?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'directives?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'techniques?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'groups?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all (default)' | 'none' | 'directives' | 'techniques' | 'groups'").array(),
      ),
    })['~standard'],
  },
})

export const postArchivesImportHandler = defineHandler({
  form: {
    '~standard': type({
      'archive?': type('File').describe(
        'The ZIP archive file containing policies in a conventional layout and serialization format',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'import'").describe('The id of the action'),
      data: type({ 'archiveImported?': 'boolean' }).describe(
        'Details about archive import process',
      ),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getBrandingHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'getBrandingConf'").describe('The id of the action'),
      data: type({ branding: BrandingConfSchema }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postBrandingHandler = defineHandler({
  json: { '~standard': BrandingConfSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'updateBRandingConf'").describe('The id of the action'),
      data: type({ branding: BrandingConfSchema }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postBrandingReloadHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'getBrandingConf'").describe('The id of the action'),
      data: type({ branding: BrandingConfSchema }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getChangeRequestsChangeRequestIdHandler = defineHandler({
  param: {
    '~standard': type({
      changeRequestId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Change request id'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'changeRequestDetails'").describe('The id of the action'),
      data: type({ rules: type(ChangeRequestSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postChangeRequestsChangeRequestIdHandler = defineHandler({
  param: {
    '~standard': type({
      changeRequestId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Change request id'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string').describe('Change request description'),
      'name?': type('string').describe('Change request name'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'updateChangeRequest'").describe('The id of the action'),
      data: type({ rules: type(ChangeRequestSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const deleteChangeRequestsChangeRequestIdHandler = defineHandler({
  param: {
    '~standard': type({
      changeRequestId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Change request id'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'declineChangeRequest'").describe('The id of the action'),
      data: type({ rules: type(ChangeRequestSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postChangeRequestsChangeRequestIdAcceptHandler = defineHandler({
  param: {
    '~standard': type({
      changeRequestId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Change request id'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'status?': type("'pending deployment' | 'deployed'").describe(
        'New status of the change request',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'acceptChangeRequest'").describe('The id of the action'),
      data: type({ rules: type(ChangeRequestSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getComplianceHandler = defineHandler({
  query: {
    '~standard': type({
      'precision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'getGlobalCompliance'").describe('The id of the action'),
      data: type({
        globalCompliance: type({
          compliance: type('number').describe(
            'Global compliance level (`-1` when no policies are defined)',
          ),
          'complianceDetails?': type({
            'error?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'noReport?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'successAlreadyOK?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'successNotApplicable?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'successRepaired?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'unexpectedMissingComponent?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'unexpectedUnknownComponent?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }),
        }),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getComplianceNodesHandler = defineHandler({
  query: {
    '~standard': type({
      'level?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'precision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'getNodesCompliance'").describe('The id of the action'),
      data: type({
        nodes: type(
          type({
            compliance: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Rule compliance level'),
            complianceDetails: type({
              'error?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'noReport?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successAlreadyOK?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successNotApplicable?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successRepaired?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedMissingComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedUnknownComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
            }),
            id: type('string.uuid').describe('id of the node'),
            mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
          }),
        ).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getComplianceNodesNodeIdHandler = defineHandler({
  param: { '~standard': type({ nodeId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'level?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'precision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'getNodeCompliance'").describe('The id of the action'),
      data: type({
        nodes: type(
          type({
            compliance: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Rule compliance level'),
            complianceDetails: type({
              'error?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'noReport?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successAlreadyOK?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successNotApplicable?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successRepaired?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedMissingComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedUnknownComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
            }),
            id: type('string.uuid').describe('id of the node'),
            mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
          }),
        ).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getComplianceRulesHandler = defineHandler({
  query: {
    '~standard': type({
      'level?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'precision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'getRulesCompliance'").describe('The id of the action'),
      data: type({
        rules: type(
          type({
            compliance: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Rule compliance level'),
            complianceDetails: type({
              'error?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'noReport?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successAlreadyOK?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successNotApplicable?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successRepaired?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedMissingComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedUnknownComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
            }),
            id: type('string.uuid').describe('id of the rule'),
            mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
          }),
        ).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getComplianceRulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ ruleId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'level?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'precision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'getRuleCompliance'").describe('The id of the action'),
      data: type({
        rules: type(
          type({
            compliance: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Rule compliance level'),
            complianceDetails: type({
              'error?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'noReport?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successAlreadyOK?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successNotApplicable?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successRepaired?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedMissingComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedUnknownComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
            }),
            id: type('string.uuid').describe('id of the rule'),
            mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
          }),
        ).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getCveHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'getAllCve'").describe('The id of the action'),
      data: type({ CVEs: type(CveDetailsSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postCveCheckHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'checkCVE'").describe('The id of the action'),
      data: type({ cveChecks: type(CveCheckSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getCveCheckConfigHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'getCVECheckConfiguration'").describe('The id of the action'),
      data: type({
        'apiKey?': type('string').describe('Token used by to contact the API to check CVE'),
        'url?': type('string').describe('Url used to check CVE'),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postCveCheckConfigHandler = defineHandler({
  json: {
    '~standard': type({
      'apiKey?': type('string').describe('Token used by to contact the API to check CVE'),
      'url?': type('string').describe('Url used to check CVE'),
    }).describe('CVE check config')['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'updateCVECheckConfiguration'").describe('The id of the action'),
      data: type({
        'apiKey?': type('string').describe('Token used by to contact the API to check CVE'),
        'url?': type('string').describe('Url used to check CVE'),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getCveCheckLastHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'getLastCVECheck'").describe('The id of the action'),
      data: type({ CVEChecks: type(CveCheckSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postCveListHandler = defineHandler({
  json: {
    '~standard': type({ 'cveIds?': type(type('string').describe('CVE id')).array() }).describe(
      'cveList',
    )['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'getCVEList'").describe('The id of the action'),
      data: type({ CVEs: type(CveDetailsSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postCveUpdateIndexHandler = defineHandler({
  json: {
    '~standard': type({
      'url?': type('string').describe('Url used to update CVE, will default to one set in config'),
      'years?': type(type('string').describe('Year of the CVE archive to download')).array(),
    }).describe('CVE update config')['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'updateCVE'").describe('The id of the action'),
      data: type({ CVEs: 'number.integer' }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postCveUpdateFsHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'readCVEfromFS'").describe('The id of the action'),
      data: type({ CVEs: 'number.integer' }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getDatasourcesHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'getAllDataSources'").describe('The id of the action'),
      data: type({ datasources: type(DatasourceSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const putDatasourcesHandler = defineHandler({
  json: { '~standard': DatasourceSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'createDataSource'").describe('The id of the action'),
      data: type({ datasources: type(DatasourceSchema).array() }).describe(
        'Information about the data sources',
      ),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postDatasourcesReloadHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'ReloadAllDatasourcesAllNodes'").describe('The id of the action'),
      data: 'string',
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postDatasourcesReloadDatasourceIdHandler = defineHandler({
  param: { '~standard': type({ datasourceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'ReloadOneDatasourceAllNodes'").describe('The id of the action'),
      data: 'string',
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getDatasourcesDatasourceIdHandler = defineHandler({
  param: { '~standard': type({ datasourceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'getDataSource'").describe('The id of the action'),
      data: type({ datasources: type(DatasourceSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postDatasourcesDatasourceIdHandler = defineHandler({
  param: { '~standard': type({ datasourceId: 'string' })['~standard'] },
  json: { '~standard': DatasourceSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'updateDataSource'").describe('The id of the action'),
      data: type({ datasources: type(DatasourceSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const deleteDatasourcesDatasourceIdHandler = defineHandler({
  param: { '~standard': type({ datasourceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'deleteDataSource'").describe('The id of the action'),
      data: type({ datasources: type(DatasourceSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getDirectivesHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'listDirectives'").describe('The id of the action'),
      data: type({ directives: type(DirectiveSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const putDirectivesHandler = defineHandler({
  json: { '~standard': DirectiveNewSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'createDirective'").describe('The id of the action'),
      data: type({ directives: type(DirectiveSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getDirectivesDirectiveIdHandler = defineHandler({
  param: { '~standard': type({ directiveId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'directiveDetails'").describe('The id of the action'),
      data: type({ directives: type(DirectiveSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postDirectivesDirectiveIdHandler = defineHandler({
  param: { '~standard': type({ directiveId: 'string.uuid' })['~standard'] },
  json: { '~standard': DirectiveSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'updateDirective'").describe('The id of the action'),
      data: type({ directives: type(DirectiveSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const deleteDirectivesDirectiveIdHandler = defineHandler({
  param: { '~standard': type({ directiveId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'deleteDirective'").describe('The id of the action'),
      data: type({ directives: type(DirectiveSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postDirectivesDirectiveIdCheckHandler = defineHandler({
  param: { '~standard': type({ directiveId: 'string.uuid' })['~standard'] },
  json: { '~standard': DirectiveSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'checkDirective'").describe('The id of the action'),
      data: type({ directives: type(DirectiveSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getGroupsHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'listGroups'").describe('The id of the action'),
      data: type({ groups: type(GroupSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const putGroupsHandler = defineHandler({
  json: { '~standard': GroupNewSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'createGroup'").describe('The id of the action'),
      data: type({ groups: type(GroupSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const putGroupsCategoriesHandler = defineHandler({
  json: { '~standard': GroupCategorySchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'CreateGroupCategory'").describe('The id of the action'),
      data: type({ groupCategories: type(GroupCategorySchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getGroupsCategoriesGroupCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({ groupCategoryId: type('string.uuid').describe('Group category id') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      action: type("'GetGroupCategoryDetails'").describe('The id of the action'),
      data: type({ groupCategories: type(GroupCategorySchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postGroupsCategoriesGroupCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({ groupCategoryId: type('string.uuid').describe('Group category id') })[
      '~standard'
    ],
  },
  json: { '~standard': GroupCategoryUpdateSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'UpdateGroupCategory'").describe('The id of the action'),
      data: type({ groupCategories: type(GroupCategorySchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const deleteGroupsCategoriesGroupCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({ groupCategoryId: type('string.uuid').describe('Group category id') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      action: type("'DeleteGroupCategory'").describe('The id of the action'),
      data: type({ groupCategories: type(GroupCategorySchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getGroupsTreeHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'GetGroupTree'").describe('The id of the action'),
      data: type({ groupCategories: type({}).describe('Group tree') }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'groupDetails'").describe('The id of the action'),
      data: type({ groups: type(GroupSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string.uuid' })['~standard'] },
  json: { '~standard': GroupUpdateSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'updateGroup'").describe('The id of the action'),
      data: type({ groups: type(GroupSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const deleteGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'deleteGroup'").describe('The id of the action'),
      data: type({ groups: type(GroupSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postGroupsGroupIdReloadHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'reloadGroup'").describe('The id of the action'),
      data: type({ groups: type(GroupSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getInfoHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'apiGeneralInformations'").describe('The id of the action'),
      data: type({
        availableVersions: type(ApiVersionsSchema).array(),
        documentation: type('string').describe('Link to Rudder API description'),
        endpoints: type(ApiEndpointsSchema).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getInfoDetailsEndpointNameHandler = defineHandler({
  param: { '~standard': type({ endpointName: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'apiInformations'").describe('The id of the action'),
      data: type({
        documentation: type('string').describe('Link to Rudder API description'),
        endpointName: type('string').describe(
          'The endpoint name as key and the endpoint description as value',
        ),
        endpoints: type(
          type({ 'httpVerb?': 'unknown', 'version?': ApiVersionSchema }).describe(
            'Supported path and version for that endpoint',
          ),
        ).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getInfoSectionIdHandler = defineHandler({
  param: { '~standard': type({ sectionId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'apiSubInformations'").describe('The id of the action'),
      data: type({
        availableVersions: type(ApiVersionsSchema).array(),
        documentation: type('string').describe('Link to Rudder API description'),
        endpoints: type(ApiEndpointsSchema).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getInventoriesInfoHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'queueInformation'").describe('The id of the action'),
      data: type({
        queueMaxSize: 'number.integer',
        queueSaturated: type('boolean').describe('Is the inventory queue full'),
      }).describe('Information about the service'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postInventoriesUploadHandler = defineHandler({
  form: {
    '~standard': type({
      'file?': type('File').describe(
        'The inventory file. The original file name is used to check extension, that should be .xml[.gz] or .ocs[.gz]',
      ),
      'signature?': type('File').describe(
        'The signature file. The original file name is used to check extension, that should be ${originalInventoryFileName}.sign[.gz]',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'uploadInventory'").describe('The id of the action'),
      data: 'string',
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postInventoriesWatcherRestartHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'fileWatcherRestart'").describe('The id of the action'),
      data: 'string',
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postInventoriesWatcherStartHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'fileWatcherStart'").describe('The id of the action'),
      data: 'string',
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postInventoriesWatcherStopHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'fileWatcherStop'").describe('The id of the action'),
      data: 'string',
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getMethodsHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ methods: MethodsSchema }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postMethodsReloadHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ methods: MethodsSchema }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getNodesHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'composition?': "'and' | 'or'",
      'select?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'listAcceptedNodes'").describe('The id of the action'),
      data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the nodes'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const putNodesHandler = defineHandler({
  json: { '~standard': NodeAddSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'createNode'").describe('The id of the action'),
      data: type({
        created: type(type('string').describe('created nodes ID')).array(),
        failed: type(type('string').describe('failed nodes ID')).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postNodesApplyPolicyHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'applyPolicyAllNodes'").describe('The id of the action'),
      data: type(
        type({
          'hostname?': type('string').describe('Node hostname'),
          'id?': type('string').describe('Rudder id of the node'),
          'result?': type('string').describe('Result or policy application trigger'),
        }),
      ).array(),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getNodesPendingHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': 'string',
      'composition?': "'and' | 'or'",
      'select?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'listPendingNodes'").describe('The id of the action'),
      data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the nodes'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postNodesPendingNodeIdHandler = defineHandler({
  param: { '~standard': type({ nodeId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'status?': type("'accepted' | 'refused'").describe('New status of the pending node'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'changePendingNodeStatus'").describe('The id of the action'),
      data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the node'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getNodesStatusHandler = defineHandler({
  query: { '~standard': type({ ids: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'getNodesStatus'").describe('The id of the action'),
      data: type({
        nodes: type(
          type({
            id: type('string').describe('Unique id of the node'),
            status: type("'pending' | 'accepted' | 'deleted' | 'unknown'").describe(
              'Status of the node',
            ),
          }),
        )
          .array()
          .describe('List of nodeId and associated status'),
      }).describe('List of nodeId and associated status'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getNodesNodeIdHandler = defineHandler({
  param: { '~standard': type({ nodeId: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'nodeDetails'").describe('The id of the action'),
      data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the node'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postNodesNodeIdHandler = defineHandler({
  param: { '~standard': type({ nodeId: 'string' })['~standard'] },
  json: { '~standard': NodeSettingsSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'updateNode'").describe('The id of the action'),
      data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the node'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const deleteNodesNodeIdHandler = defineHandler({
  param: { '~standard': type({ nodeId: 'string' })['~standard'] },
  query: { '~standard': type({ 'mode?': "'move' | 'erase'" })['~standard'] },
  response: {
    '~standard': type({
      action: type("'deleteNode'").describe('The id of the action'),
      data: type({ nodes: type(NodeFullSchema).array() }).describe('Information about the node'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postNodesNodeIdApplyPolicyHandler = defineHandler({
  param: { '~standard': type({ nodeId: 'string' })['~standard'] },
})

export const postNodesNodeIdFetchDataHandler = defineHandler({
  param: { '~standard': type({ nodeId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'ReloadAllDatasourcesOneNode'").describe('The id of the action'),
      data: 'string',
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postNodesNodeIdFetchDataDatasourceIdHandler = defineHandler({
  param: { '~standard': type({ nodeId: 'string', datasourceId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'ReloadOneDatasourceOneNode'").describe('The id of the action'),
      data: 'string',
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getNodesNodeIdInheritedPropertiesHandler = defineHandler({
  param: { '~standard': type({ nodeId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'nodeInheritedProperties'").describe('The id of the action'),
      data: type(NodeInheritedPropertiesSchema)
        .array()
        .describe('Information about the node inherited properties'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getParametersHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'listParameters'").describe('The id of the action'),
      data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const putParametersHandler = defineHandler({
  json: { '~standard': ParameterSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'createParameter'").describe('The id of the action'),
      data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
      id: type('string').describe('Id of the parameter'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getParametersParameterIdHandler = defineHandler({
  param: { '~standard': type({ parameterId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'parameterDetails'").describe('The id of the action'),
      data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
      id: type('string').describe('Id of the parameter'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postParametersParameterIdHandler = defineHandler({
  param: { '~standard': type({ parameterId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'updateParameter'").describe('The id of the action'),
      data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
      id: type('string').describe('Id of the parameter'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const deleteParametersParameterIdHandler = defineHandler({
  param: { '~standard': type({ parameterId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'deleteParameter'").describe('The id of the action'),
      data: type({ parameters: type(ParameterSchema).array() }).describe('Parameters'),
      id: type('string').describe('Id of the parameter'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getRulesHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'listRules'").describe('The id of the action'),
      data: type({ rules: type(RuleSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const putRulesHandler = defineHandler({
  json: { '~standard': RuleNewSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'createRule'").describe('The id of the action'),
      data: type({ rules: type(RuleSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const putRulesCategoriesHandler = defineHandler({
  json: { '~standard': RuleCategorySchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'CreateRuleCategory'").describe('The id of the action'),
      data: type({ ruleCategories: type(RuleCategorySchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getRulesCategoriesRuleCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({ ruleCategoryId: type('string.uuid').describe('Rule category id') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      action: type("'GetRuleCategoryDetails'").describe('The id of the action'),
      data: type({ rulesCategories: type(RuleCategorySchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postRulesCategoriesRuleCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({ ruleCategoryId: type('string.uuid').describe('Rule category id') })[
      '~standard'
    ],
  },
  json: { '~standard': RuleCategoryUpdateSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'UpdateRuleCategory'").describe('The id of the action'),
      data: type({ ruleCategories: type(RuleCategorySchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const deleteRulesCategoriesRuleCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({ ruleCategoryId: type('string.uuid').describe('Rule category id') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      action: type("'DeleteRuleCategory'").describe('The id of the action'),
      data: type({ groupCategories: type(RuleCategorySchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getRulesTreeHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'GetRuleTree'").describe('The id of the action'),
      data: type({ ruleCategories: type({}).describe('Rule tree') }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getRulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ ruleId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'ruleDetails'").describe('The id of the action'),
      data: type({ rules: type(RuleSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postRulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ ruleId: 'string.uuid' })['~standard'] },
  json: { '~standard': RuleWithCategorySchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'updateRule'").describe('The id of the action'),
      data: type({ rules: type(RuleWithCategorySchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const deleteRulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ ruleId: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'deleteRule'").describe('The id of the action'),
      data: type({ rules: type(RuleSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postScaleoutrelayDemoteNodeIdHandler = defineHandler({
  param: { '~standard': type({ nodeId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'demoteToNode'").describe('The id of the action'),
      data: type('string').describe('Success or error message'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postScaleoutrelayPromoteNodeIdHandler = defineHandler({
  param: { '~standard': type({ nodeId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'promoteToRelay'").describe('The id of the action'),
      data: type('string').describe('Success or error message'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getSecretIndexHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'getAllSecrets'").describe('The id of the action'),
      data: type({
        secrets: type(
          type({
            description: type('string').describe(
              'The description of the secret to identify it more easily',
            ),
            name: type('string').describe(
              'The name of the secret used as a reference on the value',
            ),
          }),
        )
          .array()
          .describe('List of API version and status'),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const putSecretIndexHandler = defineHandler({
  json: { '~standard': SecretsSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'addSecret'").describe('The id of the action'),
      data: type({
        secrets: type(
          type({
            description: type('string').describe(
              'The description of the secret to identify it more easily',
            ),
            name: type('string').describe(
              'The name of the secret used as a reference on the value',
            ),
          }),
        )
          .array()
          .describe('List of API version and status'),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postSecretIndexHandler = defineHandler({
  json: { '~standard': SecretsSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'updateSecret'").describe('The id of the action'),
      data: type({
        secrets: type(
          type({
            description: type('string').describe(
              'The description of the secret to identify it more easily',
            ),
            name: type('string').describe(
              'The name of the secret used as a reference on the value',
            ),
          }),
        )
          .array()
          .describe('List of API version and status'),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getSecretNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'getSecret'").describe('The id of the action'),
      data: type({
        secrets: type(
          type({
            description: type('string').describe(
              'The description of the secret to identify it more easily',
            ),
            name: type('string').describe(
              'The name of the secret used as a reference on the value',
            ),
          }),
        )
          .array()
          .describe('List of API version and status'),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const deleteSecretNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'deleteSecret'").describe('The id of the action'),
      data: type({
        secrets: type(
          type({
            description: type('string').describe(
              'The description of the secret to identify it more easily',
            ),
            name: type('string').describe(
              'The name of the secret used as a reference on the value',
            ),
          }),
        )
          .array()
          .describe('List of API version and status'),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getSettingsHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'getAllSettings'").describe('The id of the action'),
      data: type({
        settings: type({
          'allowed_networks?': type(
            type({
              'allowed_networks?': type(
                type('string').describe(
                  'Allowed network (`0.0.0.0/0` for no restriction `a.b.c.d/32` for one IP)',
                ),
              )
                .array()
                .describe('List of allowed networks'),
              'id?': type('string').describe('Rudder id of the policy server'),
            }),
          )
            .array()
            .describe('List of allowed networks for each policy server (root and relays)'),
          'change_message_prompt?': type('string').describe('Explanation to display'),
          'display_recent_changes_graphs?': type('boolean').describe('Display changes graphs'),
          'enable_change_message?': type('boolean').describe('Enable change audit logs'),
          'enable_change_request?': type('boolean').describe('Enable Change Requests'),
          'enable_javascript_directives?': type('string').describe(
            'Enable script evaluation in Directives',
          ),
          'enable_self_deployment?': type('boolean').describe('Allow self deployment'),
          'enable_self_validation?': type('boolean').describe('Allow self validation'),
          'first_run_hour?': type('number.integer').describe('First agent run time - hour'),
          'first_run_minute?': type('number.integer').describe('First agent run time - minute'),
          'global_policy_mode?': type("'enforce' | 'audit'").describe(
            'Define the default setting for global policy mode',
          ),
          'global_policy_mode_overridable?': type('boolean').describe(
            'Allow overrides on this default setting',
          ),
          'heartbeat_frequency?': type('number.integer').describe(
            'Send heartbeat every heartbeat_frequency runs (only on **changes-only** compliance mode)',
          ),
          'mandatory_change_message?': type('boolean').describe('Make message mandatory'),
          'modified_file_ttl?': type('number.integer').describe(
            'Number of days to retain modified files',
          ),
          'node_accept_duplicated_hostname?': type('boolean').describe(
            'Allow acceptation of a pending node when another one with the same hostname is already accepted',
          ),
          'node_onaccept_default_policyMode?': type("'default' | 'enforce' | 'audit'").describe(
            'Default policy mode for accepted node',
          ),
          'node_onaccept_default_state?': type(
            "'enabled' | 'ignored' | 'empty-policies' | 'initializing' | 'preparing-eol'",
          ).describe('Set default state for node when they are accepted within Rudder'),
          'output_file_ttl?': type('number.integer').describe(
            'Number of days to retain agent output files',
          ),
          'relay_server_synchronization_method?': type("'classic' | 'rsync' | 'disabled'").describe(
            'Method used to synchronize data between server and relays, either "classic" (agent protocol, default), "rsync" (use rsync to synchronize, that you\'ll need to be manually set up), or "disabled" (use third party system to transmit data)',
          ),
          'relay_server_synchronize_policies?': type('boolean').describe(
            "If **rsync** is set as a synchronization method, use rsync to synchronize policies between Rudder server and relays. If false, you'll have to synchronize policies yourself.",
          ),
          'relay_server_synchronize_shared_files?': type('boolean').describe(
            "If **rsync** is set as a synchronization method, use rsync to synchronize shared files between Rudder server and relays. If false, you'll have to synchronize shared files yourself.",
          ),
          'reporting_mode?': type(
            "'full-compliance' | 'changes-only' | 'reports-disabled'",
          ).describe('Compliance reporting mode'),
          'require_time_synchronization?': type('boolean').describe(
            'Require time synchronization between nodes and policy server',
          ),
          'rudder_compute_changes?': type('boolean').describe(
            'Compute list of changes (repaired reports) per rule',
          ),
          'rudder_compute_dyngroups_max_parallelism?': type('string').describe(
            'Set the parallelism to compute dynamic group, as a number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
          ),
          'rudder_generation_compute_dyngroups?': type('boolean').describe(
            'Recompute all dynamic groups at the start of policy generation',
          ),
          'rudder_generation_continue_on_error?': type('boolean').describe(
            'Policy generation continues on error during NodeConfiguration evaluation',
          ),
          'rudder_generation_delay?': type('string').describe(
            'Set a delay before starting policy generation, this will allow you to accumulate changes before they are deployed to Nodes, and can also lessen webapp resources needs. The value is a number followed by the time unit needed (seconds/s, minutes/m, hours/h ...), ie "5m" for 5 minutes',
          ),
          'rudder_generation_js_timeout?': type('number.integer').describe(
            'Policy generation JS evaluation of directive parameter timeout in seconds',
          ),
          'rudder_generation_max_parallelism?': type('string').describe(
            'Set the policy generation parallelism, either as an number of thread (i.e. 4), or a multiplicative of the number of core (x0.5)',
          ),
          'rudder_generation_policy?': type('string').describe(
            "Should policy generation be triggered automatically after a change (value 'all'), or should we wait until a manual launch (through api or UI, value 'onlyManual') or even no policy generation at all (value \"none\")",
          ),
          'rudder_report_protocol_default?': type("'HTTPS' | 'SYSLOG'").describe(
            'Default reporting protocol used',
          ),
          'rudder_save_db_compliance_details?': type('boolean').describe(
            'Store all compliance details in database',
          ),
          'rudder_save_db_compliance_levels?': type('boolean').describe(
            'Store all compliance levels in database',
          ),
          'rudder_verify_certificates?': type('boolean').describe(
            'Enforce certificate validation in all HTTPS calls',
          ),
          'run_frequency?': type('number.integer').describe(
            'Agent run schedule - time between agent runs (in minutes)',
          ),
          'send_metrics?': type('string').describe('Send anonymous usage statistics'),
          'splay_time?': type('number.integer').describe(
            'Maximum delay after scheduled run time (random interval)',
          ),
          'unexpected_unbound_var_values?': type('boolean').describe(
            'Allows multiple reports for configuration based on a multivalued variable',
          ),
        }),
      }).describe('Information about the setting'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getSettingsAllowedNetworksNodeIdHandler = defineHandler({
  param: { '~standard': type({ nodeId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'getAllowedNetworks'").describe('The id of the action'),
      data: type({
        settings: type({
          allowed_networks: type('unknown[]').describe('Array of allowed networks'),
        }),
      }).describe('Information about the allowed_networks settings'),
      id: type('string').describe('Target policy server ID'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postSettingsAllowedNetworksNodeIdHandler = defineHandler({
  param: { '~standard': type({ nodeId: 'string' })['~standard'] },
  json: {
    '~standard': type({ 'value?': type({}).describe('New value of the allowed networks') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      action: type("'modifyAllowedNetworks'").describe('The id of the action'),
      data: type({
        'allowed_networks?': type('unknown[]').describe('Array of allowed networks'),
        settings: 'unknown',
      }).describe('Information about the allowed_networks settings'),
      'id?': type('string').describe('The id of the modified node'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postSettingsAllowedNetworksNodeIdDiffHandler = defineHandler({
  param: { '~standard': type({ nodeId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'allowed_networks?': type({
        'add?': type('unknown[]').describe(
          'List of networks to add to existing allowed networks for that server',
        ),
        'delete?': type('unknown[]').describe(
          'List of networks to remove from existing allowed networks for that server',
        ),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'modifySetting'").describe('The id of the action'),
      data: type({
        'allowed_networks?': type('unknown[]').describe('Array of allowed networks'),
        settings: 'unknown',
      }).describe('Information about the allowed_networks settings'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getSettingsSettingIdHandler = defineHandler({
  param: { '~standard': type({ settingId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'getSetting'").describe('The id of the action'),
      data: type({
        'settingId?': type('string').describe('Id and value of the property'),
        settings: 'unknown',
      }).describe('Information about the setting'),
      id: type('string').describe('Id of the setting'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postSettingsSettingIdHandler = defineHandler({
  param: { '~standard': type({ settingId: 'string' })['~standard'] },
  json: {
    '~standard': type({ 'value?': type('string').describe('New value of the setting') })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      action: type("'modifySetting'").describe('The id of the action'),
      data: type({
        'settingId?': type('string').describe('Id and value of the property'),
        settings: 'unknown',
      }).describe('Information about the setting'),
      id: type('string').describe('Id of the setting'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getStatusHandler = defineHandler({})

export const getSystemArchivesArchiveKindHandler = defineHandler({
  param: {
    '~standard': type({ archiveKind: "'full' | 'groups' | 'rules' | 'directives' | 'parameters'" })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      action: type(
        "'archiveFull' | 'archiveGroups' | 'archiveRules' | 'archiveDirectives' | 'archiveParameters'",
      ).describe('The kind of the archive'),
      data: type({
        full: type(type({ commiter: 'string', gitCommit: 'string', id: 'string' })).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postSystemArchivesArchiveKindHandler = defineHandler({
  param: {
    '~standard': type({ archiveKind: "'full' | 'groups' | 'rules' | 'directives' | 'parameters'" })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      action: type(
        "'archiveFull' | 'archiveGroups' | 'archiveRules' | 'archiveDirectives' | 'archiveParameters'",
      ).describe('The kind of the archive'),
      data: type({ full: type({ commiter: 'string', gitCommit: 'string', id: 'string' }) }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postSystemArchivesArchiveKindRestoreArchiveRestoreKindHandler = defineHandler({
  param: {
    '~standard': type({
      archiveKind: "'full' | 'groups' | 'rules' | 'directives' | 'parameters'",
      archiveRestoreKind: type("'latestArchive' | 'latestCommit' | 'archive ID'").describe(
        'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type(
        "'restoreFullLatestArchive' | 'restoreGroupLatestArchive' | 'restoreRulesLatestArchive' | 'restoreDirectivesLatestArchive' | 'restoreParametersLatestArchive' | 'restoreFullLatestCommit' | 'restoreGroupLatestCommit' | 'restoreRulesLatestCommit' | 'restoreDirectivesLatestCommit' | 'restoreParametersLatestCommit' | 'archiveFullDateRestore' | 'archiveGroupDateRestore' | 'archiveRulesDateRestore' | 'archiveDirectivesDateRestore' | 'archiveParametersDateRestore'",
      ).describe('The kind of the archive'),
      data: type({
        'directive?': 'string',
        'full?': 'string',
        'groups?': 'string',
        'parameters?': 'string',
        'rules?': 'string',
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getSystemArchivesArchiveKindZipCommitIdHandler = defineHandler({
  param: {
    '~standard': type({
      archiveKind: "'full' | 'groups' | 'rules' | 'directives' | 'parameters'",
      commitId: 'string',
    })['~standard'],
  },
})

export const getSystemHealthcheckHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'getHealthcheckResult'").describe('The id of the action'),
      data: type(CheckSchema).array(),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getSystemInfoHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'getSystemInfo'").describe('The id of the action'),
      data: type({
        rudder: type({
          'build-time': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          'full-version': 'string',
          'major-version': 'string',
        }),
      }).describe('Information about the service'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postSystemMaintenancePurgeSoftwareHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'purgeSoftware'").describe('The id of the action'),
      data: type(type('string').describe('a success message.')).array(),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postSystemRegeneratePoliciesHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'regeneratePolicies'").describe('The id of the action'),
      data: type({ policies: "'Started'" }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postSystemReloadHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'reloadAll'").describe('The id of the action'),
      data: type({ groups: "'Started'", techniques: "'Started'" }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postSystemReloadGroupsHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'reloadGroups'").describe('The id of the action'),
      data: type({ groups: "'Started'" }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postSystemReloadTechniquesHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'reloadTechniques'").describe('The id of the action'),
      data: type({ techniques: "'Started'" }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getSystemStatusHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'getStatus'").describe('The id of the action'),
      data: type({ 'global?': "'OK'" }).describe('Status of the service'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postSystemUpdatePoliciesHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'updatePolicies'").describe('The id of the action'),
      data: type({ policies: "'Started'" }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getTechniquesHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ techniques: TechniquesSchema }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const putTechniquesHandler = defineHandler({
  json: { '~standard': TechniquesSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ techniques: type({ technique: EditorTechniqueSchema }) }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getTechniquesCategoriesHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ techniqueCategories: CategoriesTreeSchema }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postTechniquesReloadHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ techniques: TechniquesSchema }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getTechniquesVersionsHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ techniques: TechniquesVersionsSchema }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getTechniquesTechniqueIdHandler = defineHandler({
  param: {
    '~standard': type({ techniqueId: type('string').describe('Technique ID') })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ techniques: type(type({ JREditorTechnique: EditorTechniqueSchema })).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getTechniquesTechniqueIdDirectivesHandler = defineHandler({
  param: {
    '~standard': type({ techniqueId: type('string').describe('Technique ID') })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'listTechniquesDirectives'").describe('The id of the action'),
      data: type({ directives: type(DirectiveSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getTechniquesTechniqueIdTechniqueVersionHandler = defineHandler({
  param: {
    '~standard': type({
      techniqueId: type('string').describe('Technique ID'),
      techniqueVersion: type('string').describe('Technique version'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ techniques: type(type({ JREditorTechnique: EditorTechniqueSchema })).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postTechniquesTechniqueIdTechniqueVersionHandler = defineHandler({
  param: {
    '~standard': type({
      techniqueId: type('string').describe('Technique ID'),
      techniqueVersion: type('string').describe('Technique version'),
    })['~standard'],
  },
  json: { '~standard': TechniquesSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ techniques: type({ technique: EditorTechniqueSchema }) }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const deleteTechniquesTechniqueIdTechniqueVersionHandler = defineHandler({
  param: {
    '~standard': type({
      techniqueId: type('string').describe('Technique ID'),
      techniqueVersion: type('string').describe('Technique version'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({
        'techniques?': type({
          id: type('string').describe('Deleted technique ID'),
          version: type('string').describe('Deleted technique version'),
        }),
        resources: 'unknown',
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getTechniquesTechniqueIdTechniqueVersionDirectivesHandler = defineHandler({
  param: {
    '~standard': type({
      techniqueId: type('string').describe('Technique ID'),
      techniqueVersion: type('string').describe('Technique version'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'listTechniqueDirectives'").describe('The id of the action'),
      data: type({ directives: type(DirectiveSchema).array() }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getTechniquesTechniqueIdTechniqueVersionResourcesHandler = defineHandler({
  param: {
    '~standard': type({
      techniqueId: type('string').describe('Technique ID'),
      techniqueVersion: type('string').describe('Technique version'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ resources: TechniquesResourcesSchema }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getTechniquesTechniqueIdTechniqueVersionRevisionsHandler = defineHandler({
  param: {
    '~standard': type({
      techniqueId: type('string').describe('Technique ID'),
      techniqueVersion: type('string').describe('Technique version'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'listTechniques'").describe('The id of the action'),
      data: type({ techniques: TechniquesRevisionsSchema }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postUsermanagementHandler = defineHandler({
  json: { '~standard': UsersSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'addUser'").describe('The id of the action'),
      data: type({
        addedUser: type({
          'password?': type('string').describe(
            'this password will be hashed for you if the `isPreHashed` is set on false',
          ),
          'role?': type('string[]').describe("defined user's permissions"),
          'username?': 'string',
        }),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getUsermanagementRolesHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'getRole'").describe('The id of the action'),
      data: type(
        type({
          id: type("'inventory' | 'compliance' | 'administrator' | 'etc'").describe(
            'Name of the role',
          ),
          rights: type("'node_read' | 'userAccount_all'").array().describe("Role's rights"),
        }),
      ).array(),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postUsermanagementUpdateUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  json: { '~standard': UsersSchema['~standard'] },
  response: {
    '~standard': type({
      action: type("'updateUser'").describe('The id of the action'),
      data: type({
        updatedUser: type({
          password: type('string').describe('New password given'),
          role: type('string[]').describe("defined user's permissions"),
          username: type('string').describe('New Username'),
        }),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getUsermanagementUsersHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'getUserInfo'").describe('The id of the action'),
      data: type({
        digest: "'BCRYPT' | 'SHA512' | 'SHA256' | 'SHA1' | 'MD5'",
        users: type(UsersSchema).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getUsermanagementUsersReloadHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'reloadUserConf'").describe('The id of the action'),
      data: type({ reload: type({ status: 'string' }) }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const deleteUsermanagementUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'deleteUser'").describe('The id of the action'),
      data: type({
        deletedUser: type({ username: type('string').describe('Username of the deleted user') }),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const getUsersHandler = defineHandler({
  response: {
    '~standard': type({
      action: type("'listUsers'").describe('The id of the action'),
      data: type(ValidatedUserSchema).array(),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const postValidatedUsersHandler = defineHandler({
  json: {
    '~standard': type({
      validatedUsers: type('string[]').describe('list of user to put in validated list'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      action: type("'addUser'").describe('The id of the action'),
      data: ValidatedUserSchema,
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})

export const deleteValidatedUsersUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: {
    '~standard': type({
      action: type("'listUsers'").describe('The id of the action'),
      data: type('string').describe('the user removed from validated list'),
      result: type("'success' | 'error'").describe('Result of the request'),
    })['~standard'],
  },
})
