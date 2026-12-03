import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AccessEntrySchema,
  AgentStateSchema,
  ConfigCOAPSchema,
  ConfigDHCPSchema,
  ConfigIPMISchema,
  ConfigMQTTSchema,
  ConfigNETFLOWSchema,
  ConfigPROXYSchema,
  ConfigSFLOWSchema,
  ConfigSNMPTCPSchema,
  ConfigSNMPv3Schema,
  ConfigSSHSchema,
  ConfigSYSLOGSchema,
  ConfigTELNETSchema,
  ConfigTFTPSchema,
  ConfigTODSchema,
  ConfigWEBSchema,
  IPAliasSchema,
  IPSourceSchema,
  SyslogMsgSchema,
  TelnetUserSchema,
  TimerScriptSchema,
  TrapDestSchema,
  TripletSchema,
} from '../components'

export const mimicHandler = new Hono()
  .post(
    '/mimic/access/add/:user/:agents/:mask',
    describeRoute({
      description: 'Adds/Overwrites the user entry in the access control database.',
      operationId: 'access_add',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Adds/Overwrites the user entry in the access control database.',
      tags: ['Access'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user: Schema.String, agents: Schema.String, mask: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/access/del/:user',
    describeRoute({
      description: "Using '*' for user clears all the users.",
      operationId: 'access_del',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Clears a users entry from access control database.',
      tags: ['Access'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/access/get/acldb',
    describeRoute({
      description: 'If nothing is specified then this returns "".',
      operationId: 'access_get_acldb',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Returns the current access control database in use.',
      tags: ['Access'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/access/get/admindir',
    describeRoute({
      description:
        'If nothing is specified in admin/settings.cfg then returns "". If no admin directory is specified then the shared area will be used where needed (e.g. for persistent info, access control data files etc. )',
      operationId: 'access_get_admindir',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Returns the current admin directory.',
      tags: ['Access'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/access/get/adminuser',
    describeRoute({
      description: 'If nothing is specified in admin/settings.cfg then returns "".',
      operationId: 'access_get_adminuser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Returns the current administrator.',
      tags: ['Access'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/access/get/enabled',
    describeRoute({
      description: '0 indicates that it is disabled, 1 indicates it is enabled.',
      operationId: 'access_get_enabled',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Returns the state of access control checking.',
      tags: ['Access'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/access/list',
    describeRoute({
      description:
        'Each entry consists of user, agents (in minimal range representation) and access mask (not used currently).',
      operationId: 'access_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AccessEntrySchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Returns an array of entries.',
      tags: ['Access'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/access/load/:filename',
    describeRoute({
      description: "If filename is not specified then the currently set 'acldb' parameter is used.",
      operationId: 'access_load',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Loads the specified file for access control data.',
      tags: ['Access'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/access/save/:filename',
    describeRoute({
      description: "If filename is not specified then the currently set 'acldb' parameter is used.",
      operationId: 'access_save',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Saves current access control data in specified file.',
      tags: ['Access'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/access/set/acldb/:databaseName',
    describeRoute({
      description: 'This will be used for subsequent load and save operations.',
      operationId: 'access_set_acldb',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Allows setting the name of the current access control database.',
      tags: ['Access'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ databaseName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/access/set/enabled/:enabledOrNot',
    describeRoute({
      description: '0 indicates disabled, 1 indicates enabled.',
      operationId: 'access_set_enabled',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Allows the user to enable/disable the access control check.',
      tags: ['Access'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ enabledOrNot: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/add/:IP',
    describeRoute({
      description: 'Add an agent.',
      operationId: 'new',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Add an agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          IP: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(TripletSchema).annotate({ description: 'Triplet array' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/from/add/:IP/:port',
    describeRoute({
      description:
        'An empty ipaddress or 0.0.0.0 both imply any address. Similarly an empty port or 0 both imply any port. For agents with source-address-indexing enabled, messages which do not match any source address will be discarded with an ERROR message, similar to community string mismatches.',
      operationId: 'from_add',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Add a source address that the agent will accept messages from.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          IP: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/from/delete/:IP/:port',
    describeRoute({
      description:
        'An empty ipaddress or 0.0.0.0 both imply any address. Similarly an empty port or 0 both imply any port. For agents with source-address-indexing enabled, messages which do not match any source address will be discarded with an ERROR message, similar to community string mismatches.',
      operationId: 'from_del',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'delete a source address that the agent will accept messages from.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          IP: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/from/list',
    describeRoute({
      description:
        'This in effect implements source-address-indexing, where 2 agents with the same address can be configured, each accepting messages from different management stations.',
      operationId: 'from_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(IPSourceSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'List the source addresses that the agent will accept messages from.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/changed',
    describeRoute({
      description: 'has the agent value space changed?',
      operationId: 'get_changed',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'has the agent value space changed?',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/config_changed',
    describeRoute({
      description: 'has the lab configuration changed?',
      operationId: 'get_config_changed',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'has the lab configuration changed?',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/delay',
    describeRoute({
      description: 'The minimum granularity is 10 msec.',
      operationId: 'get_delay',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
          links: {
            address: {
              operationRef: '#/mimic/agent/{agentNum}/get/start',
              parameters: { agentNum: '$request.body#/agentNum' },
            },
          },
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'one-way transit delay in msec.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/drops',
    describeRoute({
      description: 'drop rate (every N-th PDU). 0 means no drops.',
      operationId: 'get_drops',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'drop rate (every N-th PDU). 0 means no drops.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/host',
    describeRoute({
      description:
        'Currently, only IPv4 addresses are allowed as the main address of the agent, but both IPv4 and IPv6 addresses are allowed as IP aliases for the agent.',
      operationId: 'get_host',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
          links: {
            address: {
              operationRef: '#/mimic/agent/{agentNum}/value/get/{object}/{instance}/{variable}',
              parameters: {
                agentNum: '$request.body#/agentNum',
                instance: '$response.body#',
                object: 'ipAdEntIfIndex',
                variable: 'v',
              },
            },
          },
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'host address of the agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/inform_timeout',
    describeRoute({
      description:
        'The agent will retransmit INFORM PDUs at this interval until it has received a reply from the manager.',
      operationId: 'get_inform_timeout',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'timeout in seconds for retransmitting INFORM PDUs.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/interface',
    describeRoute({
      description: 'network interface card for the agent.',
      operationId: 'get_interface',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
          links: {
            address: {
              operationRef: '#/mimic/agent/{agentNum}/get/mask',
              parameters: { agentNum: '$request.body#/agentNum' },
            },
          },
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'network interface card for the agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/mask',
    describeRoute({
      description: 'subnet mask of the agent.',
      operationId: 'get_mask',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
          links: {
            address: {
              operationRef: '#/mimic/agent/{agentNum}/get/port',
              parameters: { agentNum: '$request.body#/agentNum' },
            },
          },
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'subnet mask of the agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/mibs',
    describeRoute({
      description: 'set of MIBs, simulations and scenarios',
      operationId: 'get_mibs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TripletSchema))),
            },
          },
          description: 'successful operation',
          links: {
            address: {
              operationRef: '#/mimic/agent/{agentNum}/get/sim',
              parameters: { agentNum: '$request.body#/agentNum' },
            },
          },
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'set of MIBs, simulations and scenarios',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/num_starts',
    describeRoute({
      description:
        'This count is incremented each time an agent starts. It affects the SNMPv3 EngineBoots parameter.',
      operationId: 'get_number_starts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'number of starts for the agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/oiddir',
    describeRoute({
      description: 'MIB directory of the agent.',
      operationId: 'get_oiddir',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'MIB directory of the agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/owner',
    describeRoute({
      description: 'owner of the agent.',
      operationId: 'get_owner',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'owner of the agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/pdusize',
    describeRoute({
      description: 'The limit for this configurable is 65536.',
      operationId: 'get_pdusize',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'maximum PDU size.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/port',
    describeRoute({
      description: 'port number',
      operationId: 'get_port',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
          links: {
            address: {
              operationRef: '#/mimic/agent/{agentNum}/get/protocol',
              parameters: { agentNum: '$request.body#/agentNum' },
            },
          },
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'port number',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/privdir',
    describeRoute({
      description: 'private directory of the agent.',
      operationId: 'get_privdir',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'private directory of the agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/protocol',
    describeRoute({
      description: 'protocols supported by agent as an array of strings',
      operationId: 'get_protocols',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
          links: {
            address: {
              operationRef: '#/mimic/agent/{agentNum}/protocol/{prot}/get/config',
              parameters: { agentNum: '$request.body#/agentNum', prot: '$response.body#' },
            },
          },
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'protocols supported by agent',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/read',
    describeRoute({
      description: 'read community string',
      operationId: 'get_read_community',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
          links: {
            address: {
              operationRef: '#/mimic/agent/{agentNum}/get/write',
              parameters: { agentNum: '$request.body#/agentNum' },
            },
          },
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'read community string',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/scen',
    describeRoute({
      description: 'first scenario name',
      operationId: 'get_scen',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'first scenario name',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/sim',
    describeRoute({
      description: 'first simulation name',
      operationId: 'get_sim',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
          links: {
            address: {
              operationRef: '#/mimic/agent/{agentNum}/get/scen',
              parameters: { agentNum: '$request.body#/agentNum' },
            },
          },
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'first simulation name',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/start',
    describeRoute({
      description: 'relative start time',
      operationId: 'get_starttime',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
          links: {
            address: {
              operationRef: '#/mimic/agent/{agentNum}/get/mibs',
              parameters: { agentNum: '$request.body#/agentNum' },
            },
          },
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'relative start time',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/state',
    describeRoute({
      description: '0-Unknown 1-Running 2-Stopped 3-Halted 4-Paused 5-Deleted 6-Stopping',
      operationId: 'get_agent_state',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'current running state of the agent',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/state_changed',
    describeRoute({
      description: 'has the agent state changed?',
      operationId: 'get_state_changed',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'has the agent state changed?',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/statistics',
    describeRoute({
      description:
        'The statistics are returned as 64-bit decimal numbers for the following statistics, total, discarded, error, GET, GETNEXT, SET, GETBULK, trap, GET variables, GETNEXT variables, SET variables, GETBULK variables, INFORM sent, INFORM re-sent, INFORM timed out, INFORM acked, INFORM REPORT',
      operationId: 'get_statistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'current statistics of the agent instance',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/trace',
    describeRoute({
      description: 'SNMP PDU tracing',
      operationId: 'get_trace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'SNMP PDU tracing',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/validate',
    describeRoute({
      description:
        'Is a bitmask in which with the following bits (from LSB) check for type, length, range, access',
      operationId: 'get_validate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'SNMP SET validation policy.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/write',
    describeRoute({
      description: 'write community string',
      operationId: 'get_write_community',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
          links: {
            address: {
              operationRef: '#/mimic/agent/{agentNum}/get/delay',
              parameters: { agentNum: '$request.body#/agentNum' },
            },
          },
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'write community string',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/halt',
    describeRoute({
      description: 'Halt the current agent.',
      operationId: 'halt',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Halt the current agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/ipalias/add/:IP/:port/:mask/:interface',
    describeRoute({
      description:
        'port defaults to 161 if not specified. mask defaults to the class-based network mask for the address. interface defaults to the default network interface.  If port is set to 0, the system will automatically select a port number. This is useful for client-mode protocols, such as TFTP or TOD. Upon start of an IP alias with a 0 (auto-assigned) port number, its port will change to contain the value of the selected system port.',
      operationId: 'add_ipalias',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Adds a new ipalias for the agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          IP: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          mask: Schema.String,
          interface: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/ipalias/delete/:IP/:port',
    describeRoute({
      description: 'port defaults to 161 if not specified.',
      operationId: 'del_ipalias',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Deletes an existing ipalias from the agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          IP: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/ipalias/list',
    describeRoute({
      description:
        'The agent host address (set with mimic agent set host) is not in this list, since it is already accessible separately with mimic agent get host.',
      operationId: 'list_ipaliases',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(IPAliasSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Lists all the additional ipaliases configured for the agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/ipalias/start/:IP/:port',
    describeRoute({
      description: 'port defaults to 161 if not specified.',
      operationId: 'start_ipalias',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Starts an existing ipalias for the agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          IP: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/ipalias/status/:IP/:port',
    describeRoute({
      description: 'port defaults to 161 if not specified.',
      operationId: 'status_ipalias',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Returns the status (0=down, 1=up) of an existing ipalias for the agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          IP: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/ipalias/stop/:IP/:port',
    describeRoute({
      description: 'port defaults to 161 if not specified.',
      operationId: 'stop_ipalias',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Stops an existing ipalias for the agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          IP: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/pause',
    describeRoute({
      description: 'Pause the current agent.',
      operationId: 'pause_now',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Pause the current agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/coap/get/args',
    describeRoute({
      description: "Agent's COAP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_coap_get_args',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's COAP argument structure",
      tags: ['COAP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/coap/get/config',
    describeRoute({
      description: "Agent's COAP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_coap_get_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigCOAPSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's COAP configuration",
      tags: ['COAP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/coap/get/statistics',
    describeRoute({
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_coap_get_statistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's COAP statistics",
      tags: ['COAP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/coap/get/trace',
    describeRoute({
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_coap_get_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigCOAPSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's COAP traffic tracing",
      tags: ['COAP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/coap/set/config/:argument/:value',
    describeRoute({
      description: "Agent's COAP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_coap_set_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's COAP configuration",
      tags: ['COAP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/coap/set/trace/:enableOrNot',
    describeRoute({
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_coap_set_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's COAP traffic tracing",
      tags: ['COAP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/get/args',
    describeRoute({
      description: "Agent's DHCP configuration particulars",
      operationId: 'protocol_dhcp_get_args',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's DHCP argument structure",
      tags: ['DHCP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/get/config',
    describeRoute({
      description: "Agent's DHCP configuration hwaddr,classid,add_options,script",
      operationId: 'protocol_dhcp_get_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigDHCPSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's DHCP configuration",
      tags: ['DHCP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/get/statistics',
    describeRoute({
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_dhcp_get_statistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's DHCP statistics",
      tags: ['DHCP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/get/trace',
    describeRoute({
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_dhcp_get_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigDHCPSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's DHCP traffic tracing",
      tags: ['DHCP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/params',
    describeRoute({
      description: 'DHCP-OFFER message parameters',
      operationId: 'protocol_dhcp_params',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Show the parameters configured by the server in its DHCP-OFFER message',
      tags: ['DHCP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/set/config/:argument/:value',
    describeRoute({
      description: "Agent's DHCP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_dhcp_set_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's DHCP configuration",
      tags: ['DHCP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/set/trace/:enableOrNot',
    describeRoute({
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_dhcp_set_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's DHCP traffic tracing",
      tags: ['DHCP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/get/args',
    describeRoute({
      description: "Agent's IPMI configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_ipmi_get_args',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's IPMI argument structure",
      tags: ['IPMI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/get/config',
    describeRoute({
      description: "Agent's IPMI configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_ipmi_get_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigIPMISchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's IPMI configuration",
      tags: ['IPMI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/get/statistics',
    describeRoute({
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_ipmi_get_statistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's IPMI statistics",
      tags: ['IPMI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/get/trace',
    describeRoute({
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_ipmi_get_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigIPMISchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's IPMI traffic tracing",
      tags: ['IPMI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/get/:attr',
    describeRoute({
      description:
        'Attribute can be working_authtype ,session_id, outbound_seq, inbound_seq , field_N',
      operationId: 'protocol_ipmi_get_attr',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the outgoing message's attributes",
      tags: ['IPMI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          attr: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/set/config/:argument/:value',
    describeRoute({
      description: "Agent's IPMI configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_ipmi_set_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's IPMI configuration",
      tags: ['IPMI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/set/trace/:enableOrNot',
    describeRoute({
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_ipmi_set_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's IPMI traffic tracing",
      tags: ['IPMI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/set/:attr/:value',
    describeRoute({
      description:
        'Attribute can be working_authtype ,session_id, outbound_seq, inbound_seq , field_N',
      operationId: 'protocol_ipmi_set_attr',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the outgoing message's attributes",
      tags: ['IPMI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          attr: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/get/protstate',
    describeRoute({
      description:
        '0 - stopped, 2 - disconnected, 3 - connecting, 4 - connected, 5 - waiting for CONNACK, 6 - waiting for SUBACK, 7 - CONNACK received, in steady state',
      operationId: 'protocol_mqtt_client_get_protstate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's MQTT TCP connection state",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/get/state',
    describeRoute({
      description: '0 means stopped, 1 means running',
      operationId: 'protocol_mqtt_client_get_state',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's MQTT state",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/message/card',
    describeRoute({
      description: '0 or more',
      operationId: 'protocol_mqtt_client_message_card',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's current messages' cardinality",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/message/get/:msgNum/:attr',
    describeRoute({
      description:
        'Attribute can be topic, interval, count, sent , pre, post, properties(list of PUBLISH properties), properties.i (i-th PUBLISH property), properties.PROP-NAME (PUBLISH property with name PROP-NAME)',
      operationId: 'protocol_mqtt_client_message_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's message attributes",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          msgNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          attr: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/message/set/:msgNum/:attr/:value',
    describeRoute({
      description:
        'Attribute can not be sent or properties . Use set/{msgNum}/count/{value} together with get/{msgNum}/count to throttle the outgoing MQTT message to the broker.',
      operationId: 'protocol_mqtt_client_message_set',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's message attributes",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          msgNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          attr: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/resubscribe/:subNum',
    describeRoute({
      description: 'Restarts a subscription',
      operationId: 'protocol_mqtt_client_resubscribe',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Restart receiving messages from a subcription of the agent',
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          subNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/runtime/abort',
    describeRoute({
      description: 'Abort a connection',
      operationId: 'protocol_mqtt_client_runtime_abort',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Abort agent's MQTT TCP session without sending DISCONNECT command",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/runtime/connect',
    describeRoute({
      description: 'Start a connection',
      operationId: 'protocol_mqtt_client_runtime_connect',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Start agent's MQTT TCP session",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/runtime/disconnect',
    describeRoute({
      description: 'Graceful disconnect',
      operationId: 'protocol_mqtt_client_runtime_disconnect',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Disconnect agent's MQTT TCP session by sending DISCONNECT command",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/broker/:brokerAddr',
    describeRoute({
      description: 'Broker IP address',
      operationId: 'protocol_mqtt_client_set_broker',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's MQTT TCP connection target broker",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          brokerAddr: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/cleansession/:cleanOrNot',
    describeRoute({
      description: '1 for clean session , 0 not',
      operationId: 'protocol_mqtt_client_set_cleansession',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's MQTT session",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          cleanOrNot: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/clientid/:clientID',
    describeRoute({
      description: 'MQTT client ID',
      operationId: 'protocol_mqtt_client_set_clientid',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's MQTT client ID",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          clientID: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/keepalive/:aliveTime',
    describeRoute({
      description: 'Keep alive the TCP connection',
      operationId: 'protocol_mqtt_client_set_keepalive',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's MQTT TCP keepalive",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          aliveTime: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/on_disconnect/:action',
    describeRoute({
      description: 'Action to take when MQTT session is disconnected',
      operationId: 'protocol_mqtt_client_set_on_disconnect',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's MQTT disconnection action",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          action: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/password/:password',
    describeRoute({
      description: 'Client password',
      operationId: 'protocol_mqtt_client_set_password',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's MQTT client password",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          password: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/port/:port',
    describeRoute({
      description: 'target TCP port',
      operationId: 'protocol_mqtt_client_set_port',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's MQTT TCP connection target port",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          port: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/username/:username',
    describeRoute({
      description: 'Client username',
      operationId: 'protocol_mqtt_client_set_username',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's MQTT client username",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          username: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/willmsg/:msg',
    describeRoute({
      description: 'Will message',
      operationId: 'protocol_mqtt_client_set_willmsg',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's MQTT client's will",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          msg: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/willqos/:qos',
    describeRoute({
      description: 'QOS field',
      operationId: 'protocol_mqtt_client_set_willqos',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's MQTT will message's QOS field",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          qos: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/willretain/:retain',
    describeRoute({
      description: 'Retaining will',
      operationId: 'protocol_mqtt_client_set_willretain',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's MQTT retained will",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          retain: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/willtopic/:topic',
    describeRoute({
      description: 'Will topic for the will message',
      operationId: 'protocol_mqtt_client_set_willtopic',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's MQTT client will's topic",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          topic: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/subscribe/card',
    describeRoute({
      description: '0 or more',
      operationId: 'protocol_mqtt_client_subscribe_card',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's current subscriptions' cardinality",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/subscribe/get/:subNum/:attr',
    describeRoute({
      description:
        'Attribute can be topic, properties(list of SUBSCRIBE properties), properties.i (i-th SUBSCRIBE property), properties.PROP-NAME (SUBSCRIBE property with name PROP-NAME)',
      operationId: 'protocol_mqtt_client_subscribe_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's subscription attributes",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          subNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          attr: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/subscribe/set/:subNum/:attr/:value',
    describeRoute({
      description: 'Attribute can not be properties .',
      operationId: 'protocol_mqtt_client_subscribe_set',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's subscribe attributes",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          subNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          attr: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/unsubscribe/:subNum',
    describeRoute({
      description: 'Stops a subscription',
      operationId: 'protocol_mqtt_client_unsubscribe',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Stops receiving messages from a subcription of the agent',
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          subNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/get/args',
    describeRoute({
      description: "Agent's MQTT configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_mqtt_get_args',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's MQTT argument structure",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/get/config',
    describeRoute({
      description: "Agent's MQTT configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_mqtt_get_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigMQTTSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's MQTT configuration",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/get/statistics',
    describeRoute({
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_mqtt_get_statistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's MQTT statistics",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/get/trace',
    describeRoute({
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_mqtt_get_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigMQTTSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's MQTT traffic tracing",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/set/config/:argument/:value',
    describeRoute({
      description: "Agent's MQTT configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_mqtt_set_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's MQTT configuration",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/set/trace/:enableOrNot',
    describeRoute({
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_mqtt_set_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's MQTT traffic tracing",
      tags: ['MQTT'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/flow/change/dfs_interval/:interval',
    describeRoute({
      description: 'Interval in msec .',
      operationId: 'protocol_netflow_change_dfs',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Change NETFLOW data export interval',
      tags: ['NETFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          interval: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/flow/change/tfs_interval/:interval',
    describeRoute({
      description: 'Interval in msec .',
      operationId: 'protocol_netflow_change_tfs',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Change NETFLOW template export interval',
      tags: ['NETFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          interval: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/flow/change/:flowset-uid/:field-num/:attr/:value',
    describeRoute({
      description: 'Change attributes',
      operationId: 'protocol_netflow_change_attr',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Change NETFLOW export attributes',
      tags: ['NETFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          'flowset-uid': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          'field-num': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          attr: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/netflow/flow/list',
    describeRoute({
      description: 'Show list of NETFLOW exports',
      operationId: 'protocol_netflow_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Show list of NETFLOW exports',
      tags: ['NETFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/netflow/get/args',
    describeRoute({
      description:
        "Agent's NETFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_netflow_get_args',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's NETFLOW argument structure",
      tags: ['NETFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/netflow/get/config',
    describeRoute({
      description:
        "Agent's NETFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_netflow_get_config',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConfigNETFLOWSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's NETFLOW configuration",
      tags: ['NETFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/netflow/get/statistics',
    describeRoute({
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_netflow_get_statistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's NETFLOW statistics",
      tags: ['NETFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/netflow/get/trace',
    describeRoute({
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_netflow_get_trace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConfigNETFLOWSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's NETFLOW traffic tracing",
      tags: ['NETFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/halt',
    describeRoute({
      description: 'Halt NETFLOW traffic',
      operationId: 'protocol_netflow_halt',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Halt NETFLOW traffic',
      tags: ['NETFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/reload',
    describeRoute({
      description: 'Reload NETFLOW configuration before resuming traffic',
      operationId: 'protocol_netflow_reload',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Reload NETFLOW configuration before resuming traffic',
      tags: ['NETFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/resume',
    describeRoute({
      description: 'Resuming traffic',
      operationId: 'protocol_netflow_resume',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Resuming traffic',
      tags: ['NETFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/set/collector/:collectorIP',
    describeRoute({
      description: 'Allow changing collector without stopping agent',
      operationId: 'protocol_netflow_set_collector',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Swap NETFLOW collector',
      tags: ['NETFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          collectorIP: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/set/config/:argument/:value',
    describeRoute({
      description:
        "Agent's NETFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_netflow_set_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's NETFLOW configuration",
      tags: ['NETFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/set/filename/:fileName',
    describeRoute({
      description: 'Allow reloading the configuration file for an agent without stopping agent',
      operationId: 'protocol_netflow_set_fileName',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Swap NETFLOW configuration file',
      tags: ['NETFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          fileName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/set/trace/:enableOrNot',
    describeRoute({
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_netflow_set_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's NETFLOW traffic tracing",
      tags: ['NETFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/proxy/get/args',
    describeRoute({
      description: "Agent's PROXY configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_proxy_get_args',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's PROXY argument structure",
      tags: ['PROXY'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/proxy/get/config',
    describeRoute({
      description: "Agent's PROXY configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_proxy_get_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigPROXYSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's PROXY configuration",
      tags: ['PROXY'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/proxy/get/statistics',
    describeRoute({
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_proxy_get_statistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's PROXY statistics",
      tags: ['PROXY'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/proxy/get/trace',
    describeRoute({
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_proxy_get_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigPROXYSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's PROXY traffic tracing",
      tags: ['PROXY'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/proxy/port/add/:port/:target/:targetPort',
    describeRoute({
      description: 'Additional proxy target',
      operationId: 'protocol_proxy_port_add',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Add individual proxy target on the agent and the simulator host',
      tags: ['PROXY'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          target: Schema.String,
          targetPort: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/proxy/port/isStarted/:port',
    describeRoute({
      description: 'Check individual target',
      operationId: 'protocol_proxy_port_isstarted',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Check individual target',
      tags: ['PROXY'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/proxy/port/list',
    describeRoute({
      operationId: 'protocol_proxy_port_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'List all proxy targets',
      tags: ['PROXY'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/proxy/port/remove/:port',
    describeRoute({
      description: 'Remove proxy target',
      operationId: 'protocol_proxy_port_remove',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Remove individual proxy target on the agent and the simulator host',
      tags: ['PROXY'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/proxy/port/start/:port',
    describeRoute({
      description: 'Start additional target',
      operationId: 'protocol_proxy_port_start',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Start additional target',
      tags: ['PROXY'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/proxy/port/stop/:port',
    describeRoute({
      description: 'Stop additional target',
      operationId: 'protocol_proxy_port_stop',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Stop additional target',
      tags: ['PROXY'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/proxy/set/config/:argument/:value',
    describeRoute({
      description: "Agent's PROXY configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_proxy_set_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's PROXY configuration",
      tags: ['PROXY'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/proxy/set/trace/:enableOrNot',
    describeRoute({
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_proxy_set_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's PROXY traffic tracing",
      tags: ['PROXY'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/sflow/get/args',
    describeRoute({
      description: "Agent's SFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_sflow_get_args',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's SFLOW argument structure",
      tags: ['SFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/sflow/get/config',
    describeRoute({
      description: "Agent's SFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_sflow_get_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigSFLOWSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's SFLOW configuration",
      tags: ['SFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/sflow/get/statistics',
    describeRoute({
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_sflow_get_statistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's SFLOW statistics",
      tags: ['SFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/sflow/get/trace',
    describeRoute({
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_sflow_get_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigSFLOWSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's SFLOW traffic tracing",
      tags: ['SFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/sflow/halt',
    describeRoute({
      description: 'Halt SFLOW traffic',
      operationId: 'protocol_sflow_halt',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Halt SFLOW traffic',
      tags: ['SFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/sflow/reload',
    describeRoute({
      description: 'Reload SFLOW configuration before resuming traffic',
      operationId: 'protocol_sflow_reload',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Reload SFLOW configuration before resuming traffic',
      tags: ['SFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/sflow/resume',
    describeRoute({
      description: 'Resuming traffic',
      operationId: 'protocol_sflow_resume',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Resuming traffic',
      tags: ['SFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/sflow/set/config/:argument/:value',
    describeRoute({
      description: "Agent's SFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_sflow_set_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's SFLOW configuration",
      tags: ['SFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/sflow/set/trace/:enableOrNot',
    describeRoute({
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_sflow_set_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's SFLOW traffic tracing",
      tags: ['SFLOW'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/get/args',
    describeRoute({
      description:
        "Agent's SNMPTCP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_snmptcp_get_args',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's SNMPTCP argument structure",
      tags: ['SNMPTCP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/get/config',
    describeRoute({
      description:
        "Agent's SNMPTCP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_snmptcp_get_config',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConfigSNMPTCPSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's SNMPTCP configuration",
      tags: ['SNMPTCP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/get/statistics',
    describeRoute({
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_snmptcp_get_statistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's SNMPTCP statistics",
      tags: ['SNMPTCP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/get/trace',
    describeRoute({
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_snmptcp_get_trace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConfigSNMPTCPSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's SNMPTCP traffic tracing",
      tags: ['SNMPTCP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/ipalias/disable/:ipaddress/:port',
    describeRoute({
      description:
        'By default, the MIMIC SNMPTCP server listens on all the IP addresses (aliases) that are configured for an agent',
      operationId: 'protocol_snmptcp_ipalias_disable',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Disable individual IP aliases on the agent and the simulator host',
      tags: ['SNMPTCP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          ipaddress: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/ipalias/enable/:ipaddress/:port',
    describeRoute({
      description:
        'By default, the MIMIC SNMPTCP server listens on all the IP addresses (aliases) that are configured for an agent',
      operationId: 'protocol_snmptcp_ipalias_enable',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Enable individual IP aliases on the agent and the simulator host',
      tags: ['SNMPTCP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          ipaddress: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/ipalias/isenabled/:ipaddress/:port',
    describeRoute({
      description:
        'By default, the MIMIC SNMPTCP server listens on all the IP addresses (aliases) that are configured for an agent',
      operationId: 'protocol_snmptcp_ipalias_isenabled',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Check individual IP aliases on the agent and the simulator host',
      tags: ['SNMPTCP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          ipaddress: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/ipalias/list',
    describeRoute({
      description:
        'By default, the MIMIC SNMPTCP server listens on all the IP addresses (aliases) that are configured for an agent',
      operationId: 'protocol_snmptcp_ipalias_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(IPAliasSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'List all IP aliases on the agent and the simulator host',
      tags: ['SNMPTCP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/set/config/:argument/:value',
    describeRoute({
      description:
        "Agent's SNMPTCP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_snmptcp_set_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's SNMPTCP configuration",
      tags: ['SNMPTCP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/set/trace/:enableOrNot',
    describeRoute({
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_snmptcp_set_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's SNMPTCP traffic tracing",
      tags: ['SNMPTCP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/access/add/:groupName/:prefix/:securityModel/:securityLevel/:contextMatch/:readView/:writeView/:notifyView',
    describeRoute({
      description: 'Adds a new access entry with the specified parameters.',
      operationId: 'protocol_snmpv3_access_add',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Adds a new access entry with the specified parameters.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          groupName: Schema.String,
          prefix: Schema.String,
          securityModel: Schema.String,
          securityLevel: Schema.String,
          contextMatch: Schema.String,
          readView: Schema.String,
          writeView: Schema.String,
          notifyView: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/access/clear',
    describeRoute({
      description: 'Clears all access entries.',
      operationId: 'protocol_snmpv3_access_clear',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Clears all access entries.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/access/del/:accessName',
    describeRoute({
      description: 'Deletes the specified access entry.',
      operationId: 'protocol_snmpv3_access_del',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Deletes the specified access entry.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          accessName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/access/list',
    describeRoute({
      description: 'Returns the current acccess entries as an array of strings.',
      operationId: 'protocol_snmpv3_access_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Returns the current acccess entries as an array of strings.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/get/config',
    describeRoute({
      description: 'Returns the SNMPv3 configuration.',
      operationId: 'protocol_snmpv3_get_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigSNMPv3Schema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Returns the SNMPv3 configuration.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/get/context_engineid',
    describeRoute({
      description: 'Retrieves the contextEngineID for the agent instance.',
      operationId: 'protocol_snmpv3_get_context_engineid',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Retrieves the contextEngineID for the agent instance.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/get/engineboots',
    describeRoute({
      description: 'Retrieves the number of times the agent has been restarted.',
      operationId: 'protocol_snmpv3_get_engineboots',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Retrieves the number of times the agent has been restarted.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/get/engineid',
    describeRoute({
      description:
        'For stopped agents, this operation is meaningless. If not explicitly set by the user then the autogenerated engineID is returned. The format of the engineID is in the familiar hex format, eg. \\x01 23 45 67 89...',
      operationId: 'protocol_snmpv3_get_engineid',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'For started agents, retrieves the current engineID in use by the snmpv3 module.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/get/enginetime',
    describeRoute({
      description: 'Retrieves the time in seconds for which the agent has been running.',
      operationId: 'protocol_snmpv3_get_enginetime',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Retrieves the time in seconds for which the agent has been running.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/group/add/:groupName/:securityModel/:securityName',
    describeRoute({
      description: 'Adds a new group entry with the specified parameters.',
      operationId: 'protocol_snmpv3_group_add',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Adds a new group entry with the specified parameters.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          groupName: Schema.String,
          securityModel: Schema.String,
          securityName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/group/clear',
    describeRoute({
      description: 'Clears all group entries.',
      operationId: 'protocol_snmpv3_group_clear',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Clears all group entries.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/group/del/:groupName',
    describeRoute({
      description: 'Deletes the specified group entry.',
      operationId: 'protocol_snmpv3_group_del',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Deletes the specified group entry.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          groupName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/group/list',
    describeRoute({
      description: 'Returns the current group entries as an array of strings.',
      operationId: 'protocol_snmpv3_group_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Returns the current group entries as an array of strings.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/set/config/:parameter/:value',
    describeRoute({
      description: 'Changes the SNMPv3 configuration.',
      operationId: 'protocol_snmpv3_set_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Changes the SNMPv3 configuration.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          parameter: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/user/add/:userName/:securityName/:authProtocol/:authKey/:privProtocol/:privKey',
    describeRoute({
      description: 'Adds a new user entry with the specified parameters.',
      operationId: 'protocol_snmpv3_user_add',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Adds a new user entry with the specified parameters.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          userName: Schema.String,
          securityName: Schema.String,
          authProtocol: Schema.String,
          authKey: Schema.String,
          privProtocol: Schema.String,
          privKey: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/user/clear',
    describeRoute({
      description: 'Clears all user entries.',
      operationId: 'protocol_snmpv3_user_clear',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Clears all user entries.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/user/del/:userName',
    describeRoute({
      description: 'Deletes the specified user entry.',
      operationId: 'protocol_snmpv3_user_del',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Deletes the specified user entry.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          userName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/user/list',
    describeRoute({
      description: 'Returns the current user entries as a Tcl list.',
      operationId: 'protocol_snmpv3_user_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Returns the current user entries as a Tcl list.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/usm/save',
    describeRoute({
      description: 'Saves current user settings in the currently loaded USM config file.',
      operationId: 'protocol_snmpv3_usm_save',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Saves current user settings in the currently loaded USM config file.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/usm/saveas/:filename',
    describeRoute({
      description: 'Saves current user settings in the specified USM config file.',
      operationId: 'protocol_snmpv3_usm_saveas',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Saves current user settings in the specified USM config file.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          filename: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/vacm/save',
    describeRoute({
      description:
        'Saves current group, access, view settings in the currently loaded VACM config file.',
      operationId: 'protocol_snmpv3_vacm_save',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary:
        'Saves current group, access, view settings in the currently loaded VACM config file.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/vacm/saveas/:filename',
    describeRoute({
      description: 'Saves current group, access, view settings in the specified VACM config file.',
      operationId: 'protocol_snmpv3_vacm_saveas',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Saves current group, access, view settings in the specified VACM config file.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          filename: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/view/add/:viewName/:viewType/:subtree/:mask',
    describeRoute({
      description: 'Adds a new view entry with the specified parameters.',
      operationId: 'protocol_snmpv3_view_add',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Adds a new view entry with the specified parameters.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          viewName: Schema.String,
          viewType: Schema.String,
          subtree: Schema.String,
          mask: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/view/clear',
    describeRoute({
      description: 'Clears all view entries.',
      operationId: 'protocol_snmpv3_view_clear',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Clears all view entries.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/view/del/:viewName',
    describeRoute({
      description: 'Deletes the specified view entry.',
      operationId: 'protocol_snmpv3_view_del',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Deletes the specified view entry.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          viewName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/view/list',
    describeRoute({
      description: 'Returns the current view entries as an array of strings.',
      operationId: 'protocol_snmpv3_view_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Returns the current view entries as an array of strings.',
      tags: ['SNMPv3'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ssh/get/args',
    describeRoute({
      description: "Agent's SSH configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_ssh_get_args',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's SSH argument structure",
      tags: ['SSH'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ssh/get/config',
    describeRoute({
      description: "Agent's SSH configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_ssh_get_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigSSHSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's SSH configuration",
      tags: ['SSH'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ssh/get/statistics',
    describeRoute({
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_ssh_get_statistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's SSH statistics",
      tags: ['SSH'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ssh/get/trace',
    describeRoute({
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_ssh_get_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigSSHSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's SSH traffic tracing",
      tags: ['SSH'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ssh/ipalias/disable/:ipaddress/:port',
    describeRoute({
      description:
        'By default, the MIMIC SSH server listens on all the IP addresses (aliases) that are configured for an agent',
      operationId: 'protocol_ssh_ipalias_disable',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Disable individual IP aliases on the agent and the simulator host',
      tags: ['SSH'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          ipaddress: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ssh/ipalias/enable/:ipaddress/:port',
    describeRoute({
      description:
        'By default, the MIMIC SSH server listens on all the IP addresses (aliases) that are configured for an agent',
      operationId: 'protocol_ssh_ipalias_enable',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Enable individual IP aliases on the agent and the simulator host',
      tags: ['SSH'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          ipaddress: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ssh/ipalias/isenabled/:ipaddress/:port',
    describeRoute({
      description:
        'By default, the MIMIC SSH server listens on all the IP addresses (aliases) that are configured for an agent',
      operationId: 'protocol_ssh_ipalias_isenabled',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Check individual IP aliases on the agent and the simulator host',
      tags: ['SSH'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          ipaddress: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ssh/ipalias/list',
    describeRoute({
      description:
        'By default, the MIMIC SSH server listens on all the IP addresses (aliases) that are configured for an agent',
      operationId: 'protocol_ssh_ipalias_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(IPAliasSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'List all IP aliases on the agent and the simulator host',
      tags: ['SSH'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ssh/set/config/:argument/:value',
    describeRoute({
      description: "Agent's SSH configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_ssh_set_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's SSH configuration",
      tags: ['SSH'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ssh/set/trace/:enableOrNot',
    describeRoute({
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_ssh_set_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's SSH traffic tracing",
      tags: ['SSH'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/syslog/get/args',
    describeRoute({
      description: "Agent's SYSLOG configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_syslog_get_args',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's SYSLOG argument structure",
      tags: ['SYSLOG'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/syslog/get/config',
    describeRoute({
      description: "Agent's SYSLOG configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_syslog_get_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigSYSLOGSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's SYSLOG configuration",
      tags: ['SYSLOG'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/syslog/get/statistics',
    describeRoute({
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_syslog_get_statistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's SYSLOG statistics",
      tags: ['SYSLOG'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/syslog/get/trace',
    describeRoute({
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_syslog_get_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigSYSLOGSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's SYSLOG traffic tracing",
      tags: ['SYSLOG'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/syslog/get/:attr',
    describeRoute({
      description: 'Attribute can be server , sequence , separator , hostname , timestamp',
      operationId: 'protocol_syslog_get_attr',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the outgoing message's attributes",
      tags: ['SYSLOG'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          attr: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/syslog/send/:pri',
    describeRoute({
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_syslog_send',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's SYSLOG traffic tracing",
      tags: ['SYSLOG'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          pri: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SyslogMsgSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/syslog/set/config/:argument/:value',
    describeRoute({
      description: "Agent's SYSLOG configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_syslog_set_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's SYSLOG configuration",
      tags: ['SYSLOG'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/syslog/set/trace/:enableOrNot',
    describeRoute({
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_syslog_set_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's SYSLOG traffic tracing",
      tags: ['SYSLOG'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/syslog/set/:attr/:value',
    describeRoute({
      description: 'Attribute can be server , sequence , separator , hostname , timestamp',
      operationId: 'protocol_syslog_set_attr',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the outgoing message's attributes",
      tags: ['SYSLOG'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          attr: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/connection/logon/:connectionID/:user/:password',
    describeRoute({
      description: 'Logon change allows (hidden) commands for a different access mode to run.',
      operationId: 'protocol_telnet_connection_logon',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Changes the connection's current logon.",
      tags: ['TELNET'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          connectionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          user: Schema.String,
          password: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/connection/request/:connectionID/:command',
    describeRoute({
      description: 'Equivalent of the command typed in by the user.',
      operationId: 'protocol_telnet_connection_request',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Executes the command asynchronously .',
      tags: ['TELNET'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          connectionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          command: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/connection/signal/:connectionID/:signalName',
    describeRoute({
      description: 'Signal name is either connect or idle',
      operationId: 'protocol_telnet_connection_signal',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Triggers the asynchronous signal event with the specified signal name',
      tags: ['TELNET'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          connectionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          signalName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/get/args',
    describeRoute({
      description: "Agent's TELNET configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_telnet_get_args',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's TELNET argument structure",
      tags: ['TELNET'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/get/config',
    describeRoute({
      description: "Agent's TELNET configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_telnet_get_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigTELNETSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's TELNET configuration",
      tags: ['TELNET'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/get/statistics',
    describeRoute({
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_telnet_get_statistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's TELNET statistics",
      tags: ['TELNET'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/get/trace',
    describeRoute({
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_telnet_get_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigTELNETSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's TELNET traffic tracing",
      tags: ['TELNET'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/ipalias/disable/:ipaddress/:port',
    describeRoute({
      description:
        'By default, the MIMIC TELNET server listens on all the IP addresses (aliases) that are configured for an agent',
      operationId: 'protocol_telnet_ipalias_disable',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Disable individual IP aliases on the agent and the simulator host',
      tags: ['TELNET'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          ipaddress: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/ipalias/enable/:ipaddress/:port',
    describeRoute({
      description:
        'By default, the MIMIC TELNET server listens on all the IP addresses (aliases) that are configured for an agent',
      operationId: 'protocol_telnet_ipalias_enable',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Enable individual IP aliases on the agent and the simulator host',
      tags: ['TELNET'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          ipaddress: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/ipalias/isenabled/:ipaddress/:port',
    describeRoute({
      description:
        'By default, the MIMIC TELNET server listens on all the IP addresses (aliases) that are configured for an agent',
      operationId: 'protocol_telnet_ipalias_isenabled',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Check individual IP aliases on the agent and the simulator host',
      tags: ['TELNET'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          ipaddress: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/ipalias/list',
    describeRoute({
      description:
        'By default, the MIMIC TELNET server listens on all the IP addresses (aliases) that are configured for an agent',
      operationId: 'protocol_telnet_ipalias_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(IPAliasSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'List all IP aliases on the agent and the simulator host',
      tags: ['TELNET'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/server/get/connections',
    describeRoute({
      description: 'IDs of all connected connections',
      operationId: 'protocol_telnet_server_get_connections',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's TELNET connections",
      tags: ['TELNET'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/server/get/keymap',
    describeRoute({
      description: 'Keymap file name',
      operationId: 'protocol_telnet_server_get_keymap',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's TELNET keymap file name",
      tags: ['TELNET'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/server/get/rulesdb',
    describeRoute({
      description: 'Rules db file name',
      operationId: 'protocol_telnet_server_get_rulesdb',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's TELNET rules db file name",
      tags: ['TELNET'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/server/get/state',
    describeRoute({
      description: 'Return 1 means accepting connections, 0 not',
      operationId: 'protocol_telnet_server_get_state',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's TELNET server state",
      tags: ['TELNET'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/server/get/userdb',
    describeRoute({
      description: 'User db file name',
      operationId: 'protocol_telnet_server_get_userdb',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's TELNET user db file name",
      tags: ['TELNET'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/server/get/users',
    describeRoute({
      description: 'List of users',
      operationId: 'protocol_telnet_server_get_users',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TelnetUserSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's TELNET users",
      tags: ['TELNET'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/set/config/:argument/:value',
    describeRoute({
      description: "Agent's TELNET configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_telnet_set_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's TELNET configuration",
      tags: ['TELNET'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/set/trace/:enableOrNot',
    describeRoute({
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_telnet_set_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's TELNET traffic tracing",
      tags: ['TELNET'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tftp/get/args',
    describeRoute({
      description: "Agent's TFTP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_tftp_get_args',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's TFTP argument structure",
      tags: ['TFTP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tftp/get/config',
    describeRoute({
      description: "Agent's TFTP configuration",
      operationId: 'protocol_tftp_get_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigTFTPSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's TFTP configuration",
      tags: ['TFTP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tftp/get/statistics',
    describeRoute({
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_tftp_get_statistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's TFTP statistics",
      tags: ['TFTP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tftp/get/trace',
    describeRoute({
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_tftp_get_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigTFTPSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's TFTP traffic tracing",
      tags: ['TFTP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/tftp/session/read/server/:srcfile',
    describeRoute({
      description: 'Session ID is returned',
      operationId: 'protocol_tftp_session_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Create a read session to download srcfile from server',
      tags: ['TFTP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          srcfile: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/tftp/session/write/server/:srcfile',
    describeRoute({
      description: 'Session ID is returned',
      operationId: 'protocol_tftp_session_write',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Create a read session to upload srcfile to server',
      tags: ['TFTP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          srcfile: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tftp/set/config/:argument/:value',
    describeRoute({
      description: "Agent's TFTP configuration",
      operationId: 'protocol_tftp_set_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's TFTP configuration",
      tags: ['TFTP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tftp/set/trace/:enableOrNot',
    describeRoute({
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_tftp_set_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's TFTP traffic tracing",
      tags: ['TFTP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/get/:parameter',
    describeRoute({
      description: 'Parameter is server , port , or dstfile',
      operationId: 'protocol_tftp_session_get_parameter',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Show a parameter of a TFTP sesssion',
      tags: ['TFTP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          sessionID: Schema.String,
          parameter: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/set/:parameter/:value',
    describeRoute({
      description: 'Parameter is server , port , or dstfile',
      operationId: 'protocol_tftp_session_set_parameter',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Set a parameter of a TFTP sesssion',
      tags: ['TFTP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          sessionID: Schema.String,
          parameter: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/start',
    describeRoute({
      description: 'Start uploading or downloading the file',
      operationId: 'protocol_tftp_session_start',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Start a TFTP sesssion',
      tags: ['TFTP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          sessionID: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/status',
    describeRoute({
      description: 'Status includes running state, bytes transfered, and time elapsed',
      operationId: 'protocol_tftp_session_status',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Check a TFTP sesssion's status",
      tags: ['TFTP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          sessionID: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/stop',
    describeRoute({
      description: 'Stop uploading or downloading the file',
      operationId: 'protocol_tftp_session_stop',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Stop a TFTP sesssion',
      tags: ['TFTP'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          sessionID: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tod/get/args',
    describeRoute({
      description: "Agent's TOD configuration",
      operationId: 'protocol_tod_get_args',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's TOD argument structure",
      tags: ['TOD'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tod/get/config',
    describeRoute({
      description: "Agent's TOD configuration",
      operationId: 'protocol_tod_get_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigTODSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's TOD configuration",
      tags: ['TOD'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tod/get/statistics',
    describeRoute({
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_tod_get_statistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's TOD statistics",
      tags: ['TOD'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tod/get/trace',
    describeRoute({
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_tod_get_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigTODSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's TOD traffic tracing",
      tags: ['TOD'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tod/gettime/server/:serverAddr/port/:portNum/script/:scriptName/timeout/:timeSec/retries/:numRetries',
    describeRoute({
      description: 'Retrive time from server',
      operationId: 'protocol_tod_gettime',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Retrieve TOD time',
      tags: ['TOD'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          serverAddr: Schema.String,
          portNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          scriptName: Schema.String,
          timeSec: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          numRetries: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tod/set/config/:argument/:value',
    describeRoute({
      description: "Agent's TOD configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_tod_set_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's TOD configuration",
      tags: ['TOD'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tod/set/trace/:enableOrNot',
    describeRoute({
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_tod_set_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's TOD traffic tracing",
      tags: ['TOD'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/web/get/args',
    describeRoute({
      description: "Agent's WEB configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_web_get_args',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's WEB argument structure",
      tags: ['WEB'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/web/get/config',
    describeRoute({
      description: "Agent's WEB configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_web_get_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigWEBSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's WEB configuration",
      tags: ['WEB'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/web/get/statistics',
    describeRoute({
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_web_get_statistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's WEB statistics",
      tags: ['WEB'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/web/get/trace',
    describeRoute({
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_web_get_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConfigWEBSchema)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's WEB traffic tracing",
      tags: ['WEB'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/web/port/add/:port',
    describeRoute({
      description: 'Add port',
      operationId: 'protocol_web_port_add',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Add the agent's WEB port",
      tags: ['WEB'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/web/port/exists/:port',
    describeRoute({
      description: 'Check the port. 1 means existing, 0 means not',
      operationId: 'protocol_web_port_exists',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's WEB port",
      tags: ['WEB'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/web/port/remove/:port',
    describeRoute({
      description: 'Remove port',
      operationId: 'protocol_web_port_remove',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Remove the agent's WEB port",
      tags: ['WEB'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/web/port/set/:port/:protocol/:version',
    describeRoute({
      description: 'Set port',
      operationId: 'protocol_web_port_set',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's WEB port attribute",
      tags: ['WEB'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          protocol: Schema.String,
          version: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/web/port/start/:port',
    describeRoute({
      description: 'Start port',
      operationId: 'protocol_web_port_start',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Start the agent's WEB port",
      tags: ['WEB'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/web/port/stop/:port',
    describeRoute({
      description: 'Stop port',
      operationId: 'protocol_web_port_stop',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Stop the agent's WEB port",
      tags: ['WEB'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/web/set/config/:argument/:value',
    describeRoute({
      description: "Agent's WEB configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_web_set_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's WEB configuration",
      tags: ['WEB'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          argument: Schema.String,
          value: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/web/set/trace/:enableOrNot',
    describeRoute({
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_web_set_trace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Set the agent's WEB traffic tracing",
      tags: ['WEB'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          enableOrNot: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/:prot/get/config',
    describeRoute({
      description: "Returns the protocol's configuration.",
      operationId: 'protocol_get_config',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Returns the protocol's configuration.",
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          prot: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/reload',
    describeRoute({
      description:
        'This only works for halted agents. The net effect is the same as restarting an agent (ie. stop, start, halt), but without disconnecting the network (and thus existing connections).',
      operationId: 'reload',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Reload the current agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/remove',
    describeRoute({
      description:
        'For speed, this operation will complete asynchronously. The same synchronization considerations apply as in /mimic/agent/start.',
      operationId: 'agent_remove',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Remove the current agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/resume',
    describeRoute({
      description: 'Resume the current agent.',
      operationId: 'resume',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Resume the current agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/save',
    describeRoute({
      description: 'Save agent MIB values.',
      operationId: 'save',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Save agent MIB values.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/delay/:delay',
    describeRoute({
      description: 'The minimum granularity is 10 msec.',
      operationId: 'set_delay',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'one-way transit delay in msec',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          delay: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/drops/:drops',
    describeRoute({
      description: '0 means no drops',
      operationId: 'set_drops',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'drop rate (every N-th PDU)',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          drops: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/host/:host',
    describeRoute({
      description:
        'Currently, only IPv4 addresses are allowed as the main address of the agent, but both IPv4 and IPv6 addresses are allowed as IP aliases for the agent.',
      operationId: 'set_host',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
          links: {
            address: {
              operationRef: '#/mimic/agent/{agentNum}/value/set/{object}/0/{variable}',
              parameters: {
                agentNum: '$request.body#/agentNum',
                object: 'sysDescr',
                variable: 'v',
              },
            },
          },
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'host address of the agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          host: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/inform_timeout/:inform_timeout',
    describeRoute({
      description:
        'The agent will retransmit INFORM PDUs at this interval until it has received a reply from the manager.',
      operationId: 'set_inform_timeout',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'timeout in seconds for retransmitting INFORM PDUs',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          inform_timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/interface/:interface',
    describeRoute({
      description: 'network interface card for the agent',
      operationId: 'set_interface',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'network interface card for the agent',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          interface: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/mask/:mask',
    describeRoute({
      description: 'subnet mask of the agent.',
      operationId: 'set_mask',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'subnet mask of the agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          mask: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/mibs',
    describeRoute({
      description: 'set of MIBs, simulations and scenarios',
      operationId: 'set_mibs',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'set of MIBs, simulations and scenarios',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(TripletSchema).annotate({ description: 'Triplet array' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/oiddir/:oiddir',
    describeRoute({
      description: 'MIB directory of the agent.',
      operationId: 'set_oiddir',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'MIB directory of the agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          oiddir: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/owner/:owner',
    describeRoute({
      description: 'owner of the agent',
      operationId: 'set_owner',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'owner of the agent',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          owner: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/pdusize/:pdusize',
    describeRoute({
      description: 'The limit for this configurable is 65536',
      operationId: 'set_pdusize',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'maximum PDU size',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          pdusize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/port/:port',
    describeRoute({
      description: 'port number',
      operationId: 'set_port',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'port number',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/privdir/:privdir',
    describeRoute({
      description: 'private directory of the agent.',
      operationId: 'set_privdir',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'private directory of the agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          privdir: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/protocol',
    describeRoute({
      description: 'protocols supported by agent as a comma-separated list',
      operationId: 'set_protocols',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt()))),
              ),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'protocols supported by agent as a comma-separated list',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ description: 'Protocol string' })),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/read/:read',
    describeRoute({
      description: 'read community string',
      operationId: 'set_read_community',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'read community string',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          read: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/start/:start',
    describeRoute({
      description: 'relative start time',
      operationId: 'set_starttime',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'relative start time',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/trace/:trace',
    describeRoute({
      description: 'SNMP PDU tracing',
      operationId: 'set_trace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'SNMP PDU tracing',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          trace: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/validate/:validate',
    describeRoute({
      description:
        'Is a bitmask in which with the following bits (from LSB) check for type, length, range, access. A default value of 65535 does all validation checking.',
      operationId: 'set_validate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'SNMP SET validation policy',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          validate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/write/:write',
    describeRoute({
      description: 'write community string',
      operationId: 'set_write_community',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'write community string',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          write: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/start',
    describeRoute({
      description:
        "For speed, this operation will complete asynchronously. A successful return from this command means the starting of the agent is in progress. If you need to rely on the agent to have completed startup, you should wait for it's state to become RUNNING.",
      operationId: 'start',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Start the current agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/stop',
    describeRoute({
      description: 'Agent primary IP address',
      operationId: 'stop',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: "Show the agent's primary IP address",
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/store/copy/:otherAgent',
    describeRoute({
      description: 'This command copies the variable store from the other agent to this agent.',
      operationId: 'agent_store_copy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'This command copies the variable store from the other agent to this agent.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          otherAgent: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/store/exists/:var',
    describeRoute({
      description: 'It returns "1" if the variable exists, else "0".',
      operationId: 'agent_store_exists',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary:
        'This command can be used as a predicate to ascertain the existence of a given variable.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          var: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/store/get/:var',
    describeRoute({
      description: 'The value will be returned as a string (like all Tcl values).',
      operationId: 'agent_store_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Fetches the value associated with a variable.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          var: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/store/list',
    describeRoute({
      description:
        'The list will be a Tcl format list with curly braces "{}" around each list element. These elements in turn are space separated.',
      operationId: 'agent_store_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'This command will return the list of variables in the said scope.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/store/lreplace/:var/:index',
    describeRoute({
      description:
        'These commands treat the variable as a list, and allow to replace an entry in the list at the specified index with the specified value. The variable has to already exist.',
      operationId: 'agent_store_lreplace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary:
        'These commands treat the variable as a list, and allow to replace an entry in the list at the specified index with the specified value. The variable has to already exist.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          var: Schema.String,
          index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/store/persists/:var',
    describeRoute({
      description: 'It returns "1" if the variable is persistent, else "0".',
      operationId: 'agent_store_persists',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary:
        'This command can be used as a predicate to ascertain the persistence of a given variable.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          var: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/store/set/:var/:persist',
    describeRoute({
      description:
        "The append sub-command will append the value to an existing variable, or create a new one. The set sub-command will overwrite an existing variable, or create a new one. The optional persist flag can be used to indicate if the variable is to be persistent as described above. By default a value of '0' will be implied for the persist flag. To avoid mistakes, for existing variables the persist flag can only be set. If you want to reset it, you first need to unset the variable.",
      operationId: 'agent_store_set',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary:
        'These commands allow the creation of a new variable, or changing an existing value.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          var: Schema.String,
          persist: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/store/unset/:var',
    describeRoute({
      description: 'This will cleanup persistent variables if needed',
      operationId: 'agent_store_unset',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Deletes a variable which is currently defined.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          var: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/timer/script/add/:script/:interval/:arg',
    describeRoute({
      description:
        'Add a new timer script to be executed at specified interval (in msec) with the specified argument.',
      operationId: 'add_timer_script',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary:
        'Add a new timer script to be executed at specified interval (in msec) with the specified argument.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          script: Schema.String,
          interval: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          arg: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/timer/script/delete/:script/:interval/:arg',
    describeRoute({
      description:
        'The first scheduled script that matches the script name, and optionally the interval and argument will be deleted.',
      operationId: 'del_timer_script',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Remove a timer script from the execution list.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          script: Schema.String,
          interval: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          arg: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/timer/script/list',
    describeRoute({
      description:
        'The command mimic timer script list lists global timer scripts, the command /mimic/timer/script/{agentNum}/list is the per-agent equivalent NOTE Global timer scripts run globally but within them you can address individual agents using {agentNum}. To schedule timerscripts for an individual agent, use /mimic/timer/script/{agentNum}.',
      operationId: 'list_timer_scripts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TimerScriptSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'List the timer scripts currently running along with the their intervals.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/trap/config/add/:IP/:port',
    describeRoute({
      description: 'Add a trap destination to the set of destinations.',
      operationId: 'trap_config_add',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Add a trap destination to the set of destinations.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          IP: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/trap/config/delete/:IP/:port',
    describeRoute({
      description: 'Remove a trap destination from the set of destinations.',
      operationId: 'trap_config_del',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Remove a trap destination from the set of destinations.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          IP: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/trap/config/list',
    describeRoute({
      description:
        'Each trap destination is identified with an IP address and a port number. The default port number is the standard SNMP trap port 162.',
      operationId: 'trap_config_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TrapDestSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'List the set of trap destinations for this agent instance.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/trap/list',
    describeRoute({
      description: 'List the outstanding asynchronous traps for this agent instance.',
      operationId: 'trap_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.String).annotate({
                    description: 'array of OID or Object strings',
                  }),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'List the outstanding asynchronous traps for this agent instance.',
      tags: ['Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/value/add/:object/:instance',
    describeRoute({
      description:
        'The object needs to specify the MIB object with the INDEX clause, usually an object whose name ends with Entry.',
      operationId: 'add',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Add an entry to a table.',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          object: Schema.String,
          instance: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/eval/:object/:instance',
    describeRoute({
      description:
        'Evaluate the values of the specified instance instance for each specified MIB object object and return it as it would through SNMP requests.',
      operationId: 'eval_value',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary:
        'Evaluate the values of the specified instance instance for each specified MIB object object and return it as it would through SNMP requests.',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          object: Schema.String,
          instance: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/get/:object/:instance/:variable',
    describeRoute({
      description: 'Get a variable in the Value Space.',
      operationId: 'get_value',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
          links: {
            address: {
              operationRef: '#/mimic/agent/{agentNum}/value/eval/{object}/{instance}',
              parameters: { agentNum: '$request.body#/agentNum', instance: 0, object: 'sysDescr' },
            },
          },
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Get a variable in the Value Space.',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          object: Schema.String,
          instance: Schema.String,
          variable: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/info/:object',
    describeRoute({
      description:
        'Return the syntactical information for the specified object, such as type, size, range, enumerations, and ACCESS.',
      operationId: 'get_info',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary:
        'Return the syntactical information for the specified object, such as type, size, range, enumerations, and ACCESS.',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          object: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/instances/:object',
    describeRoute({
      description: 'This enables MIB browsing of the MIB on the current agent.',
      operationId: 'get_instances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Display the MIB object instances for the specified object.',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          object: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/list/:OID',
    describeRoute({
      description:
        'This command is similar to the ls or dir operating system commands to list filesystem directories.',
      operationId: 'get_objects',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Display the MIB objects below the current position',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          OID: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/meval/:objInsArray',
    describeRoute({
      description:
        'Evaluate the values of the specified instance instance for each specified MIB object object and return it as it would through SNMP requests.',
      operationId: 'meval_value',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary:
        'Evaluate the values of the specified instance instance for each specified MIB object object and return it as it would through SNMP requests.',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          objInsArray: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/mget/:objInsVarArray',
    describeRoute({
      description:
        'This is a performance optimization of the mimic value get command, to be used when many variables are requested.',
      operationId: 'mget_value',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Get multiple variables in the Value Space.',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          objInsVarArray: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/mib/:object',
    describeRoute({
      description:
        'This will only return a MIB name if the object is unmistakeably defined in a MIB.',
      operationId: 'get_mib',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Return the MIB that defines the specified object.',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          object: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/value/mset',
    describeRoute({
      description:
        'This is a performance optimization of the mimic value set command, to be used when many variables are to be set.',
      operationId: 'mset_value',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Set multiple variables in the Value Space.',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.Array(Schema.String)))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/value/munset',
    describeRoute({
      description:
        'This is a performance optimization of the mimic value unset command, to be used when many variables are to be unset.',
      operationId: 'munset_value',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Unset multiple variables in the Value Space',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.Array(Schema.String)))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/name/:OID',
    describeRoute({
      description: 'Return the symbolic name of the specified object identifier.',
      operationId: 'get_name',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Return the symbolic name of the specified object identifier.',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          OID: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/oid/:object',
    describeRoute({
      description: 'Return the numeric OID of the specified object.',
      operationId: 'get_oid',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Return the numeric OID of the specified object.',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          object: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/value/remove/:object/:instance',
    describeRoute({
      description:
        'The object needs to specify the MIB object with the INDEX clause, usually an object whose name ends with Entry.',
      operationId: 'remove',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Remove an entry from a table.',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          object: Schema.String,
          instance: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/value/set/:object/:instance/:variable',
    describeRoute({
      description:
        'NOTE to set a binary string value, specify a string starting with \\\\x followed by pairs of hexadecimal digits, eg. "\\\\x 01 23 45". This command also assigns SNMP PDU action scripts for GET* and SET requests on a MIB object. The instance parameter must be 0. The following variables enable actions, g - The specified TCL script will be run on GET or GETNEXT requests. It has to exist under the simulation directory. s - The specified script will be run on SET requests. It has to exist under the simulation directory. This command also controls advanced trap generation functionality. The following variables control trap generation r, tu, c - These variables together represent the rate settings for the trap. r and tu is the actual per second rate and c represents the total duration in seconds for which the trap is sent. As soon as the c variable is set, the trap generation begins, for this reason it should be the last variable set for a particular trap. The following variables have to be set before setting the c variable to modify the behavior of the generated trap(s). OBJECT - An object name when used as a variable is looked up during the trap send and the value of that variable is included in the PDU. OBJECT.i - This type of variable will be used to assign an optional instance for the specified object in the traps varbind. The value of this variable identifies the index. e.g. The commands below will send ifIndex.2 with a value of 5 in the linkUp trap PDU. i - This variable is used to specify any extra version specific information to the trap generation code. Here is what it can be used to represent for various SNMP versions SNMPv1 - [community_string][,[enterprise][,agent_addr]] SNMPv2c - community_string SNMPv2 - source_party,destination_party,context SNMPv3 - user_name,context v - This variable lets the user override the version of the PDU being generated. The possible values are - "1", "2c", "2" and "3". o - This variable is used for traps that need extra variables to be added to the PDU along with the ones defined in the MIB as its variables. This lets the user force extra objects (along with instances if needed). All variables to be sent need to be assigned to the o variable. O - To omit any variables which are defined in the MIB you can use the O (capital o) variable. This needs to be set to the list of OIDs of the variable bindings in the order defined in the MIB. ip - The variable ip is used for generating the trap from the N-th IP alias address. a - This variable associates an action script to the trap or INFORM request. The action script specified in the value of this variable has to exist in the simulation directory. It will be executed before each instance of the trap is sent out. I - This optional variable controls the generation of INFORM PDUs. An INFORM is sent only if the variable is non-zero, else a TRAP is generated. R, T, E - This variable associates an action script to the INFORM request. The action script specified in the value of this variable has to exist in the simulation directory. The action script associated with the R variable will be executed on receiving a INFORM RESPONSE, the one associated with the T variable on a timeout (ie. no response), the one associated with the E variable on a report PDU. eid.IP-ADDRESS.PORT - control variable allows to configure message authoritative engine id for the destination specified by IP-ADDRESS and optionally by PORT. eb.IP-ADDRESS.PORT - control variable allows to configure message authoritative engine boots. et.IP-ADDRESS.PORT - control variable allows to configure message authoritative engine time.',
      operationId: 'set_value',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Set a variable in the Value Space.',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          object: Schema.String,
          instance: Schema.String,
          variable: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/split/:OID',
    describeRoute({
      description:
        'This is useful if you have an OID which is a combination of object and instance.',
      operationId: 'split_oid',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Split the numerical OID into the object OID and instance OID.',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          OID: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/state/get/:object',
    describeRoute({
      description:
        'To disable traversal into a MIB object and any subtree underneath, set the state to 0, else set the state to 1.',
      operationId: 'get_state',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Get the state of a MIB object object.',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          object: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/value/state/set/:object/:state',
    describeRoute({
      description:
        'To disable traversal into a MIB object and any subtree underneath, set the state to 0, else set the state to 1.',
      operationId: 'set_state',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Set the state of a MIB object object',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          object: Schema.String,
          state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/value/unset/:object/:instance/:variable',
    describeRoute({
      description: 'Only variables that have previously been set can be unset.',
      operationId: 'unset_value',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Unset a variable in the Value Space in order to free its memory.',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          object: Schema.String,
          instance: Schema.String,
          variable: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/variables/:object/:instance',
    describeRoute({
      description: 'This enables variable browsing of the MIB on the current agent.',
      operationId: 'get_variables',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary:
        'Display the variables for the specified instance instance for the specified MIB object object',
      tags: ['Valuespace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          object: Schema.String,
          instance: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/clear/:firstAgentNum/:lastAgentNum',
    describeRoute({
      description: 'Clear the lab configuration.',
      operationId: 'cfg_new',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'Clear the lab configuration.',
      tags: ['Daemon'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firstAgentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          lastAgentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/get/active_data_list',
    describeRoute({
      description: 'This list is guaranteed to be sorted into increasing order.',
      operationId: 'get_active_data_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
          links: {
            address: { operationId: 'get_host', parameters: { agentNum: '$response.body#/id/' } },
          },
        },
      },
      summary:
        'The list of {agentnum {statistics}} for agents that are currently active and whose statistics have changed since the last invocation of this command.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/get/active_list',
    describeRoute({
      description: 'This list is guaranteed to be sorted into increasing order.',
      operationId: 'get_active_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
          links: {
            address: {
              operationRef: '#/mimic/agent/{agentNum}/get/interface',
              parameters: { agentNum: '$response.body#' },
            },
          },
        },
      },
      summary: 'The list of {agentnum} that are currently active (running or paused).',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/get/cfgfile',
    describeRoute({
      description:
        'In the case of multi-user access this command returns a different configuration file loaded for each user.',
      operationId: 'get_cfgfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'The currently loaded lab configuration file for the particular user.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/get/cfgfile_changed',
    describeRoute({
      description:
        'Whether the loaded agent configuration file has changed since the last time this predicate was queried. This allows for a client to detect agent configuration changes and to synchronize those changes from the MIMIC daemon.',
      operationId: 'get_cfg_file_changed',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary:
        'This predicate indicates if the currently loaded agent configuration file has changed.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/get/changed_config_list',
    describeRoute({
      description:
        'This list contains at most 5000 agent(s), and is guaranteed to be sorted into increasing order.',
      operationId: 'get_changed_config_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'The list of {agentnum} for which a configurable parameter changed.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/get/changed_state_list',
    describeRoute({
      description:
        'This list contains at most 5000 agent(s), and is guaranteed to be sorted into increasing order.',
      operationId: 'get_changed_state_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AgentStateSchema))),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'The list of {agentnum state} for which the state changed.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/get/clients',
    describeRoute({
      description: 'The number of clients currently connected to the daemon.',
      operationId: 'get_clients',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'The number of clients currently connected to the daemon.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/get/configured_list',
    describeRoute({
      description: 'This list is guaranteed to be sorted into increasing order.',
      operationId: 'get_configured_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
              ),
            },
          },
          description: 'successful operation',
          links: {
            address: {
              operationRef: '#/mimic/agent/{agentNum}/get/host',
              parameters: { agentNum: '$response.body#' },
            },
          },
        },
      },
      summary: 'The list of {agentnum} that are currently configured.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/get/interfaces',
    describeRoute({
      description: 'The set of network interfaces that can be used for simulations.',
      operationId: 'get_interfaces',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'The set of network interfaces that can be used for simulations.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/get/last',
    describeRoute({
      description: 'The last configured agent instance.',
      operationId: 'get_last',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'The last configured agent instance.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/get/log',
    describeRoute({
      description: 'The current log file for the Simulator.',
      operationId: 'get_log',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'The current log file for the Simulator.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/get/max',
    describeRoute({
      description: 'The maximum number of agent instances.',
      operationId: 'get_max',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'The maximum number of agent instances.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/get/netaddr',
    describeRoute({
      description: 'The network address of the host where the MIMIC simulator is running.',
      operationId: 'get_netaddr',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'The network address of the host where the MIMIC simulator is running.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/get/netdev',
    describeRoute({
      description:
        'The default network device to be used for agent addresses if the interface is not explicitly specified for an agent.',
      operationId: 'get_netdev',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'The default network device to be used for agent addresses.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/get/product',
    describeRoute({
      description: 'The product number that is licensed.',
      operationId: 'get_product',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'The product number that is licensed.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/get/protocols',
    describeRoute({
      description: 'The set of protocols supported by the Simulator.',
      operationId: 'get_daemon_protocols',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'The set of protocols supported by the Simulator.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/get/return',
    describeRoute({
      description:
        'The OpenAPI daemon operates in two modes, nocatch, where error returns from MIMIC operations return error; or catch, where the TCL catch semantics are used (these are similar to C++ exceptions)',
      operationId: 'get_return',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'The return mode.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/get/version',
    describeRoute({
      description: 'The version of the MIMIC command interface.',
      operationId: 'get_version',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'The version of the MIMIC command interface.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/load/:cfgFile/:firstAgentNum/:lastAgentNum/:startAgentNum',
    describeRoute({
      description:
        'Load agents in cfgFile from firstAgentNum to lastAgentNum on startAgentNum of current configuration',
      operationId: 'cfg_load',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'Load the lab configuration file file.',
      tags: ['Daemon'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cfgFile: Schema.String,
          firstAgentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          lastAgentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          startAgentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/mget/:infoArray',
    describeRoute({
      description:
        'Get multiple sets of information about MIMIC, where infoArray is one of the parameters defined in the mimic get command.',
      operationId: 'mget_info',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid info string' },
      },
      summary:
        'Get multiple sets of information about MIMIC, where infoArray is one of the parameters defined in the mimic get command.',
      tags: ['Daemon'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          infoArray: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/protocol/msg/coap/get/stats_hdr',
    describeRoute({
      description: 'The headers of statistics fields',
      operationId: 'protocol_coap_get_stats_hdr',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Show the COAP statistics headers',
      tags: ['COAP'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/protocol/msg/dhcp/get/stats_hdr',
    describeRoute({
      description: 'The headers of statistics fields',
      operationId: 'protocol_dhcp_get_stats_hdr',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Show the DHCP statistics headers',
      tags: ['DHCP'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/protocol/msg/ipmi/get/stats_hdr',
    describeRoute({
      description: 'The headers of statistics fields',
      operationId: 'protocol_ipmi_get_stats_hdr',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Show the IPMI statistics headers',
      tags: ['IPMI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/protocol/msg/mqtt/get/stats_hdr',
    describeRoute({
      description: 'The headers of statistics fields',
      operationId: 'protocol_mqtt_get_stats_hdr',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Show the MQTT statistics headers',
      tags: ['MQTT'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/protocol/msg/netflow/get/stats_hdr',
    describeRoute({
      description: 'The headers of statistics fields',
      operationId: 'protocol_netflow_get_stats_hdr',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Show the NETFLOW statistics headers',
      tags: ['NETFLOW'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/protocol/msg/proxy/get/stats_hdr',
    describeRoute({
      description: 'The headers of statistics fields',
      operationId: 'protocol_proxy_get_stats_hdr',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Show the PROXY statistics headers',
      tags: ['PROXY'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/protocol/msg/sflow/get/stats_hdr',
    describeRoute({
      description: 'The headers of statistics fields',
      operationId: 'protocol_sflow_get_stats_hdr',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Show the SFLOW statistics headers',
      tags: ['SFLOW'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/protocol/msg/snmptcp/get/stats_hdr',
    describeRoute({
      description: 'The headers of statistics fields',
      operationId: 'protocol_snmptcp_get_stats_hdr',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Show the SNMPTCP statistics headers',
      tags: ['SNMPTCP'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/protocol/msg/ssh/get/stats_hdr',
    describeRoute({
      description: 'The headers of statistics fields',
      operationId: 'protocol_ssh_get_stats_hdr',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Show the SSH statistics headers',
      tags: ['SSH'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/protocol/msg/syslog/get/stats_hdr',
    describeRoute({
      description: 'The headers of statistics fields',
      operationId: 'protocol_syslog_get_stats_hdr',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Show the SYSLOG statistics headers',
      tags: ['SYSLOG'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/protocol/msg/telnet/get/stats_hdr',
    describeRoute({
      description: 'The headers of statistics fields',
      operationId: 'protocol_telnet_get_stats_hdr',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Show the TELNET statistics headers',
      tags: ['TELNET'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/protocol/msg/tftp/get/stats_hdr',
    describeRoute({
      description: 'The headers of statistics fields',
      operationId: 'protocol_tftp_get_stats_hdr',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Show the TFTP statistics headers',
      tags: ['TFTP'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/protocol/msg/tod/get/stats_hdr',
    describeRoute({
      description: 'The headers of statistics fields',
      operationId: 'protocol_tod_get_stats_hdr',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Show the TOD statistics headers',
      tags: ['TOD'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/protocol/msg/web/get/stats_hdr',
    describeRoute({
      description: 'The headers of statistics fields',
      operationId: 'protocol_web_get_stats_hdr',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Show the WEB statistics headers',
      tags: ['WEB'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/save',
    describeRoute({
      description: 'Save the lab configuration.',
      operationId: 'cfg_save',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'Save the lab configuration.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/saveas/:cfgFile/:firstAgentNum/:lastAgentNum',
    describeRoute({
      description: 'Save the lab configuration in file.',
      operationId: 'cfg_saveas',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'Save the lab configuration in file.',
      tags: ['Daemon'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cfgFile: Schema.String,
          firstAgentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          lastAgentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/set/log',
    describeRoute({
      description: 'The current log file for the Simulator.',
      operationId: 'set_log',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'The current log file for the Simulator.',
      tags: ['Daemon'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/set/netdev',
    describeRoute({
      description: 'The network address of the host where the MIMIC simulator is running.',
      operationId: 'set_netdev',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'The network address of the host where the MIMIC simulator is running.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/set/persistent',
    describeRoute({
      description:
        'The MIMIC daemon caches persistent objects and their changes, and writes them to disk at program termination. If it were to crash, these changes would be lost. This operation allows to checkpoint the cache, ie. write changes to persistent objects to disk. To save the lab configuration with per-agent persistent information the mimic save operation needs to be used.',
      operationId: 'store_save',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary:
        'This operation flushes all global objects which need to be made persistent to disk.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/start',
    describeRoute({
      description: 'Start MIMIC.',
      operationId: 'start_all_agents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'Start MIMIC.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/stop',
    describeRoute({
      description: 'Stop MIMIC.',
      operationId: 'stop_all_agents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'Stop MIMIC.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/store/exists/:var',
    describeRoute({
      description: 'It returns "1" if the variable exists, else "0".',
      operationId: 'store_exists',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary:
        'This command can be used as a predicate to ascertain the existence of a given variable.',
      tags: ['Daemon'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ var: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/store/get/:var',
    describeRoute({
      description: 'The value will be returned as a string (like all Tcl values).',
      operationId: 'store_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Fetches the value associated with a variable.',
      tags: ['Daemon'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ var: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/store/list',
    describeRoute({
      description:
        'The list will be a Tcl format list with curly braces "{}" around each list element. These elements in turn are space separated.',
      operationId: 'store_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'This command will return the list of variables in the said scope.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/store/lreplace/:var/:index',
    describeRoute({
      description:
        'These commands treat the variable as a list, and allow to replace an entry in the list at the specified index with the specified value. The variable has to already exist.',
      operationId: 'store_lreplace',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary:
        'These commands treat the variable as a list, and allow to replace an entry in the list at the specified index with the specified value. The variable has to already exist.',
      tags: ['Daemon'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          var: Schema.String,
          index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/store/persists/:var',
    describeRoute({
      description: 'It returns "1" if the variable is persistent, else "0".',
      operationId: 'store_persists',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary:
        'This command can be used as a predicate to ascertain the persistence of a given variable.',
      tags: ['Daemon'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ var: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/store/set/:var/:persist',
    describeRoute({
      description: 'Persist 1 means persistent , 0 means non-persistent',
      operationId: 'store_set',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Set the variable store for the global storage',
      tags: ['Daemon'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          var: Schema.String,
          persist: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/store/unset/:var',
    describeRoute({
      description: 'This will cleanup persistent variables if needed',
      operationId: 'store_unset',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Deletes a variable which is currently defined.',
      tags: ['Daemon'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ var: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/terminate',
    describeRoute({
      description: 'Terminate the MIMIC daemon.',
      operationId: 'terminate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'Terminate the MIMIC daemon.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/timer/script/add/:script/:interval/:arg',
    describeRoute({
      description:
        'Add a new timer script to be executed at specified interval (in msec) with the specified argument.',
      operationId: 'add_daemon_timer_script',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary:
        'Add a new timer script to be executed at specified interval (in msec) with the specified argument.',
      tags: ['Daemon'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script: Schema.String,
          interval: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          arg: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/timer/script/delete/:script/:interval/:arg',
    describeRoute({
      description:
        'The first scheduled script that matches the script name, and optionally the interval and argument will be deleted.',
      operationId: 'del_daemon_timer_script',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'Remove a timer script from the execution list.',
      tags: ['Daemon'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script: Schema.String,
          interval: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          arg: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/timer/script/list',
    describeRoute({
      description:
        'The command mimic timer script list lists global timer scripts, the command /mimic/timer/script/{agentNum}/list is the per-agent equivalent NOTE Global timer scripts run globally but within them you can address individual agents using {agentNum}. To schedule timerscripts for an individual agent, use /mimic/timer/script/{agentNum}.',
      operationId: 'list_daemon_timer_scripts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TimerScriptSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'Invalid agent number value' },
      },
      summary: 'List the timer scripts currently running along with the their intervals.',
      tags: ['Daemon'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
