import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApiErrorSchema,
  AristaSwitchDataSourceSchema,
  AristaSwitchDataSourceRequestSchema,
  BrocadeSwitchDataSourceSchema,
  BrocadeSwitchDataSourceRequestSchema,
  CheckpointFirewallDataSourceSchema,
  CheckpointFirewallDataSourceRequestSchema,
  CiscoSwitchDataSourceSchema,
  CiscoSwitchDataSourceRequestSchema,
  DataSourceListResponseSchema,
  DellSwitchDataSourceSchema,
  DellSwitchDataSourceRequestSchema,
  HPOneViewManagerDataSourceSchema,
  HPOneViewManagerDataSourceRequestSchema,
  HPVCManagerDataSourceSchema,
  HPVCManagerDataSourceRequestSchema,
  JuniperSwitchDataSourceSchema,
  JuniperSwitchDataSourceRequestSchema,
  NSXControllerDataCollectionSchema,
  NSXVManagerDataSourceSchema,
  NSXVManagerDataSourceRequestSchema,
  PanFirewallDataSourceSchema,
  PanFirewallDataSourceRequestSchema,
  SNMPConfigSchema,
  UCSManagerDataSourceSchema,
  UCSManagerDataSourceRequestSchema,
  VCenterDataSourceSchema,
  VCenterDataSourceRequestSchema,
} from '../components'

export const dataSourcesHandler = new Hono()
  .get(
    '/data-sources/arista-switches',
    describeRoute({
      description: 'List arista switch data sources',
      operationId: 'listAristaSwitches',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataSourceListResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List arista switch data sources',
      tags: ['Data Sources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/arista-switches',
    describeRoute({
      description: 'Add arista switch data source',
      operationId: 'addAristaSwitch',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AristaSwitchDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Create an arista switch data source',
      tags: ['Data Sources'],
    }),
    validator('json', Schema.toStandardSchemaV1(AristaSwitchDataSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/arista-switches/:id',
    describeRoute({
      description: 'Show arista switch data source details',
      operationId: 'getAristaSwitch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AristaSwitchDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show arista switch data source details',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/arista-switches/:id',
    describeRoute({
      description: 'Update an switch data source',
      operationId: 'updateAristaSwitch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AristaSwitchDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update an arista switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AristaSwitchDataSourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/arista-switches/:id',
    describeRoute({
      description: 'Delete an arista switch data source',
      operationId: 'deleteAristaSwitch',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Delete an arista switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/arista-switches/:id/disable',
    describeRoute({
      description: 'Disable an arista switch data source',
      operationId: 'disableAristaSwitch',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Disable an arista switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/arista-switches/:id/enable',
    describeRoute({
      description: 'Enable an arista switch data source',
      operationId: 'enableAristaSwitch',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Enable an arista switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/arista-switches/:id/snmp-config',
    describeRoute({
      description: 'Show snmp config for arista switch data source',
      operationId: 'getAristaSwitchSnmpConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SNMPConfigSchema)) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show snmp config for arista switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/arista-switches/:id/snmp-config',
    describeRoute({
      description: 'Update snmp config for arista switch data source',
      operationId: 'updateAristaSwitchSnmpConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SNMPConfigSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update snmp config for arista switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SNMPConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/brocade-switches',
    describeRoute({
      description: 'List brocade switch data sources',
      operationId: 'listBrocadeSwitches',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataSourceListResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List brocade switch data sources',
      tags: ['Data Sources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/brocade-switches',
    describeRoute({
      description: 'Add brocade switch as a data source',
      operationId: 'addBrocadeSwitch',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BrocadeSwitchDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Create a brocade switch data source',
      tags: ['Data Sources'],
    }),
    validator('json', Schema.toStandardSchemaV1(BrocadeSwitchDataSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/brocade-switches/:id',
    describeRoute({
      description: 'Show brocade switch data source details',
      operationId: 'getBrocadeSwitch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BrocadeSwitchDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show brocade switch data source details',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/brocade-switches/:id',
    describeRoute({
      description:
        'Update a brocade switch data source. Only credentials, nickname and notes can be updated.',
      operationId: 'updateBrocadeSwitch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BrocadeSwitchDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update a brocade switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(BrocadeSwitchDataSourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/brocade-switches/:id',
    describeRoute({
      description: 'Delete a brocade switch data source',
      operationId: 'deleteBrocadeSwitch',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Delete a brocade switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/brocade-switches/:id/disable',
    describeRoute({
      operationId: 'disableBrocadeSwitch',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Disable a brocade switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/brocade-switches/:id/enable',
    describeRoute({
      operationId: 'enableBrocadeSwitch',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Enable a brocade switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/brocade-switches/:id/snmp-config',
    describeRoute({
      description: 'Show snmp config for brocade switch data source',
      operationId: 'getBrocadeSwitchSnmpConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SNMPConfigSchema)) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show snmp config for brocade switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/brocade-switches/:id/snmp-config',
    describeRoute({
      description: 'Update snmp config for brocade switch data source',
      operationId: 'updateBrocadeSwitchSnmpConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SNMPConfigSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update snmp config for brocade switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SNMPConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/checkpoint-firewalls',
    describeRoute({
      description: 'List checkpoint firewall data sources',
      operationId: 'listCheckpointFirewalls',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataSourceListResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List checkpoint firewall data sources',
      tags: ['Data Sources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/checkpoint-firewalls',
    describeRoute({
      description: 'Add checkpoint firewall as data source',
      operationId: 'addCheckpointFirewall',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckpointFirewallDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Create a checkpoint firewall',
      tags: ['Data Sources'],
    }),
    validator('json', Schema.toStandardSchemaV1(CheckpointFirewallDataSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/checkpoint-firewalls/:id',
    describeRoute({
      description: 'Show checkpoint firewall data source details',
      operationId: 'getCheckpointFirewall',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckpointFirewallDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show checkpoint firewall data source details',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/checkpoint-firewalls/:id',
    describeRoute({
      description: 'Update a checkpoint firewall data source',
      operationId: 'updateCheckpointFirewall',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckpointFirewallDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update a checkpoint firewall data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CheckpointFirewallDataSourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/checkpoint-firewalls/:id',
    describeRoute({
      description: 'Delete a checkpoint firewall data source',
      operationId: 'deleteCheckpointFirewall',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Delete a checkpoint firewall data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/checkpoint-firewalls/:id/disable',
    describeRoute({
      description: 'Disable a checkpoint firewall data source',
      operationId: 'disableCheckpointFirewall',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Disable a checkpoint firewall data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/checkpoint-firewalls/:id/enable',
    describeRoute({
      description: 'Enable a checkpoint firewall data source',
      operationId: 'enableCheckpointFirewall',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Enable a checkpoint firewall data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/cisco-switches',
    describeRoute({
      description: 'List cisco switch data sources',
      operationId: 'listCiscoSwitches',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataSourceListResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List cisco switch data sources',
      tags: ['Data Sources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/cisco-switches',
    describeRoute({
      description:
        'Add cisco switch as data source. User must provide one of ip or fqdn field in the request body.\nAppropriate proxy id is retrieved from infra/nodes URL to select the proxy node.',
      operationId: 'addCiscoSwitch',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CiscoSwitchDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Create a cisco switch data source',
      tags: ['Data Sources'],
    }),
    validator('json', Schema.toStandardSchemaV1(CiscoSwitchDataSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/cisco-switches/:id',
    describeRoute({
      description: 'Show cisco switch data source details',
      operationId: 'getCiscoSwitch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CiscoSwitchDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show cisco switch data source details',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/cisco-switches/:id',
    describeRoute({
      description:
        'Update a cisco switch data source. Only credentials, nickname and notes can be updated.',
      operationId: 'updateCiscoSwitch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CiscoSwitchDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update a cisco switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CiscoSwitchDataSourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/cisco-switches/:id',
    describeRoute({
      description: 'Delete a cisco switch data source',
      operationId: 'deleteCiscoSwitch',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Delete a cisco switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/cisco-switches/:id/disable',
    describeRoute({
      description: 'Disable a cisco switch data source',
      operationId: 'disableCiscoSwitch',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Disable a cisco switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/cisco-switches/:id/enable',
    describeRoute({
      description: 'Enable a cisco switch data source',
      operationId: 'enableCiscoSwitch',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Enable a cisco switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/cisco-switches/:id/snmp-config',
    describeRoute({
      description: 'Show snmp config for cisco switch data source',
      operationId: 'getCiscoSwitchSnmpConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SNMPConfigSchema)) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show snmp config for cisco switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/cisco-switches/:id/snmp-config',
    describeRoute({
      description: 'Update snmp config for cisco switch data source',
      operationId: 'updateCiscoSwitchSnmpConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SNMPConfigSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update snmp config for cisco switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SNMPConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/dell-switches',
    describeRoute({
      description: 'List dell switch data sources',
      operationId: 'listDellSwitches',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataSourceListResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List dell switch data sources',
      tags: ['Data Sources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/dell-switches',
    describeRoute({
      description: 'Add a dell switch as data source',
      operationId: 'addDellSwitch',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DellSwitchDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Create a dell switch data source',
      tags: ['Data Sources'],
    }),
    validator('json', Schema.toStandardSchemaV1(DellSwitchDataSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/dell-switches/:id',
    describeRoute({
      description: 'Get a dell switch data source details',
      operationId: 'getDellSwitch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DellSwitchDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show dell switch data source details',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/dell-switches/:id',
    describeRoute({
      description:
        'Update a dell switch data source. Only credentials, nickname and notes can be updated',
      operationId: 'updateDellSwitch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DellSwitchDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update a dell switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(DellSwitchDataSourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/dell-switches/:id',
    describeRoute({
      description: 'Delete a data source',
      operationId: 'deleteDellSwitch',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Delete a dell switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/dell-switches/:id/disable',
    describeRoute({
      description: 'Disable a dell switch data source',
      operationId: 'disableDellSwitch',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Disable a dell switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/dell-switches/:id/enable',
    describeRoute({
      description: 'Enable a dell switch data source',
      operationId: 'enableDellSwitch',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Enable a dell switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/dell-switches/:id/snmp-config',
    describeRoute({
      description: 'Show snmp config for dell switch data source',
      operationId: 'getDellSwitchSnmpConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SNMPConfigSchema)) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show snmp config for dell switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/dell-switches/:id/snmp-config',
    describeRoute({
      description: 'Update snmp config for dell switch data source',
      operationId: 'updateDellSwitchSnmpConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SNMPConfigSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update snmp config for dell switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SNMPConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/hpov-managers',
    describeRoute({
      description: 'List hp oneview manager data sources',
      operationId: 'listHpovManagers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataSourceListResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List hp oneview manager data sources',
      tags: ['Data Sources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/hpov-managers',
    describeRoute({
      description: 'Add a hp oneview manager data source',
      operationId: 'addHpovManager',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HPOneViewManagerDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Create a hp oneview manager data source',
      tags: ['Data Sources'],
    }),
    validator('json', Schema.toStandardSchemaV1(HPOneViewManagerDataSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/hpov-managers/:id',
    describeRoute({
      description: 'Show hp oneview data source details',
      operationId: 'getHpovManager',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HPOneViewManagerDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show hp oneview data source details',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/hpov-managers/:id',
    describeRoute({
      description: 'Update a hp oneview data source',
      operationId: 'updateHpovManager',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HPOneViewManagerDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update a hp oneview data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(HPOneViewManagerDataSourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/hpov-managers/:id',
    describeRoute({
      description: 'Delete a hp oneview data source',
      operationId: 'deleteHpovManager',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Delete a hp oneview data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/hpov-managers/:id/disable',
    describeRoute({
      description: 'Disable a hp oneview data source',
      operationId: 'disableHpovManager',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Disable a hp oneview data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/hpov-managers/:id/enable',
    describeRoute({
      description: 'Enable a hp oneview data source',
      operationId: 'enableHpovManager',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Enable a hp oneview data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/hpvc-managers',
    describeRoute({
      description: 'List hpvc manager data sources',
      operationId: 'listHpvcManagers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataSourceListResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List hpvc manager data sources',
      tags: ['Data Sources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/hpvc-managers',
    describeRoute({
      description: 'Add hpvc manager data source',
      operationId: 'addHpvcManager',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HPVCManagerDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Create a hpvc manager data source',
      tags: ['Data Sources'],
    }),
    validator('json', Schema.toStandardSchemaV1(HPVCManagerDataSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/hpvc-managers/:id',
    describeRoute({
      description: 'Show hpvc data source details',
      operationId: 'getHpvcManager',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HPVCManagerDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show hpvc data source details',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/hpvc-managers/:id',
    describeRoute({
      description: 'Update a hpvc manager data source',
      operationId: 'updateHpvcManager',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HPVCManagerDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update a hpvc manager data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(HPVCManagerDataSourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/hpvc-managers/:id',
    describeRoute({
      description: 'Delete a hpvc manager data source',
      operationId: 'deleteHpvcManager',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Delete a hpvc manager data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/hpvc-managers/:id/disable',
    describeRoute({
      description: 'Disable a hpvc manager data source',
      operationId: 'disableHpvcManager',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Disable a hpvc manager data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/hpvc-managers/:id/enable',
    describeRoute({
      description: 'Enable a hpvc manager data source',
      operationId: 'enableHpvcManager',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Enable a hpvc manager data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/juniper-switches',
    describeRoute({
      description: 'List juniper switch data sources',
      operationId: 'listJuniperSwitches',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataSourceListResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List juniper switch data sources',
      tags: ['Data Sources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/juniper-switches',
    describeRoute({
      description: 'Add switch Datasource',
      operationId: 'addJuniperSwitch',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JuniperSwitchDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Add a juniper switch as data source',
      tags: ['Data Sources'],
    }),
    validator('json', Schema.toStandardSchemaV1(JuniperSwitchDataSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/juniper-switches/:id',
    describeRoute({
      description: 'Show juniper switch data source details',
      operationId: 'getJuniperSwitch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JuniperSwitchDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show juniper switch data source details',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/juniper-switches/:id',
    describeRoute({
      description: 'Update a juniper switch data source',
      operationId: 'updateJuniperSwitch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JuniperSwitchDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update a juniper switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(JuniperSwitchDataSourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/juniper-switches/:id',
    describeRoute({
      description: 'Delete a juniper switch data source',
      operationId: 'deleteJuniperSwitch',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Delete a juniper switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/juniper-switches/:id/disable',
    describeRoute({
      description: 'Disable a juniper switch data source',
      operationId: 'disableJuniperSwitch',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Disable a juniper switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/juniper-switches/:id/enable',
    describeRoute({
      description: 'Enable a juniper switch data source',
      operationId: 'enableJuniperSwitch',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Enable a juniper switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/juniper-switches/:id/snmp-config',
    describeRoute({
      description: 'Show snmp config for juniper switch data source',
      operationId: 'getJuniperSwitchSnmpConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SNMPConfigSchema)) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show snmp config for juniper switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/juniper-switches/:id/snmp-config',
    describeRoute({
      description: 'Update snmp config for a juniper switch data source',
      operationId: 'updateJuniperSwitchSnmpConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SNMPConfigSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update snmp config for a juniper switch data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SNMPConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/nsxv-managers',
    describeRoute({
      description: 'List nsx-v manager data sources',
      operationId: 'listNsxvManagers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataSourceListResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List nsx-v manager data sources',
      tags: ['Data Sources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/nsxv-managers',
    describeRoute({
      description: 'Add a nsx-v manager data source',
      operationId: 'addNsxvManagerDatasource',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NSXVManagerDataSourceSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Create a nsx-v manager data source',
      tags: ['Data Sources'],
    }),
    validator('json', Schema.toStandardSchemaV1(NSXVManagerDataSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/nsxv-managers/:id',
    describeRoute({
      description: 'Show nsx-v manager data source details',
      operationId: 'getNsxvManager',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NSXVManagerDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show nsx-v manager data source details',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/nsxv-managers/:id',
    describeRoute({
      description: 'Update a nsx-v manager data source',
      operationId: 'updateNsxvManager',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NSXVManagerDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update a nsx-v manager data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(NSXVManagerDataSourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/nsxv-managers/:id',
    describeRoute({
      description: 'Delete a nsx-v manager data source',
      operationId: 'deleteNsxvManager',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Delete a nsx-v manager data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/nsxv-managers/:id/controller-cluster',
    describeRoute({
      description: 'Show nsx controller-cluster details',
      operationId: 'getNsxvControllerCluster',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NSXControllerDataCollectionSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show nsx controller-cluster details',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/nsxv-managers/:id/controller-cluster',
    describeRoute({
      description: 'Update nsx controller-cluster details',
      operationId: 'updateNsxvControllerCluster',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NSXControllerDataCollectionSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update nsx controller-cluster details',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(NSXControllerDataCollectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/nsxv-managers/:id/disable',
    describeRoute({
      description: 'Disable a nsx-v manager data source',
      operationId: 'disableNsxvManager',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Disable a nsx-v manager data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/nsxv-managers/:id/enable',
    describeRoute({
      description: 'Enable a nsx-v manager data source',
      operationId: 'enableNsxvManager',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Enable a nsx-v manager data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/panorama-firewalls',
    describeRoute({
      description: 'List panorama firewall data sources',
      operationId: 'listPanoramaFirewalls',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataSourceListResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List panorama firewall data sources',
      tags: ['Data Sources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/panorama-firewalls',
    describeRoute({
      description: 'Add panorama firewall as data source',
      operationId: 'addPanoramaFirewall',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PanFirewallDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Create panorama firewall data source',
      tags: ['Data Sources'],
    }),
    validator('json', Schema.toStandardSchemaV1(PanFirewallDataSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/panorama-firewalls/:id',
    describeRoute({
      description: 'Show panorama firewall data source details',
      operationId: 'getPanoramaFirewall',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PanFirewallDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show panorama firewall data source details',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/panorama-firewalls/:id',
    describeRoute({
      description: 'Update a panorama firewall data source',
      operationId: 'updatePanoramaFirewall',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PanFirewallDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update a panorama firewall data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PanFirewallDataSourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/panorama-firewalls/:id',
    describeRoute({
      description: 'Delete a panorama firewall data source',
      operationId: 'deletePanoramaFirewall',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Delete a panorama firewall data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/panorama-firewalls/:id/disable',
    describeRoute({
      description: 'Disable a panorama firewall data source',
      operationId: 'disablePanoramaFirewall',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Disable a panorama firewall data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/panorama-firewalls/:id/enable',
    describeRoute({
      description: 'Enable a panorama firewall data source',
      operationId: 'enablePanoramaFirewall',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Enable a panorama firewall data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/ucs-managers',
    describeRoute({
      description: 'List ucs manager data sources',
      operationId: 'listUcsManagers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataSourceListResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List ucs manager data sources',
      tags: ['Data Sources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/ucs-managers',
    describeRoute({
      description: 'Add an ucs manager as data source',
      operationId: 'addUcsManager',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UCSManagerDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Create an ucs manager data source',
      tags: ['Data Sources'],
    }),
    validator('json', Schema.toStandardSchemaV1(UCSManagerDataSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/ucs-managers/:id',
    describeRoute({
      description: 'Show ucs manager data source details',
      operationId: 'getUcsManager',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UCSManagerDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show ucs manager data source details',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/ucs-managers/:id',
    describeRoute({
      description: 'Update an ucs manager data source',
      operationId: 'updateUcsManager',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UCSManagerDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update an ucs manager data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UCSManagerDataSourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/ucs-managers/:id',
    describeRoute({
      description: 'Delete an ucs manager data source',
      operationId: 'deleteUcsManager',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Delete an ucs manager data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/ucs-managers/:id/disable',
    describeRoute({
      description: 'Disable an ucs manager data source',
      operationId: 'disableUcsManager',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Disable an ucs manager data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/ucs-managers/:id/enable',
    describeRoute({
      description: 'Enable an ucs manager data source',
      operationId: 'enableUcsManager',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Enable an ucs manager data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/ucs-managers/:id/snmp-config',
    describeRoute({
      description: 'Show snmp config for ucs fabric interconnects',
      operationId: 'getUcsSnmpConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SNMPConfigSchema)) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show snmp config for ucs fabric interconnects',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/ucs-managers/:id/snmp-config',
    describeRoute({
      description: 'Update snmp config for ucs fabric interconnects',
      operationId: 'updateUcsSnmpConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SNMPConfigSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update snmp config for ucs fabric interconnects',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SNMPConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/vcenters',
    describeRoute({
      description: 'List vCenter data sources',
      operationId: 'listVcenters',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DataSourceListResponseSchema)),
            },
            results: {
              examples: {
                response: {
                  value: [
                    { entity_id: '18230:902:993642895', entity_type: 'VCenterDataSource' },
                    { entity_id: '18230:902:627340998', entity_type: 'VCenterDataSource' },
                  ],
                },
              },
            },
            total_count: { examples: { response: { value: 2 } } },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'List vCenter data sources',
      tags: ['Data Sources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/vcenters',
    describeRoute({
      description:
        'Add a vcenter data source. User must provide one of ip or fqdn field in the request body.\nAppropriate proxy id is retrieved from infra/nodes URL to select the proxy node.',
      operationId: 'addVcenterDatasource',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VCenterDataSourceSchema)),
            },
            credentials: {
              examples: {
                response: { value: { password: '', username: 'administrator@vsphere.local' } },
              },
            },
            enabled: { examples: { response: { value: true } } },
            entity_id: { examples: { response: { value: '18230:902:993642895' } } },
            entity_type: { examples: { response: { value: 'VCenterDataSource' } } },
            fqdn: { examples: { response: { value: null } } },
            ip: { examples: { response: { value: '10.197.17.68' } } },
            nickname: { examples: { response: { value: 'aa' } } },
            notes: { examples: { response: { value: 'ecmp lab aa' } } },
            proxy_id: { examples: { response: { value: '18230:901:1585583463' } } },
          },
          description: 'Created',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Create a vCenter data source',
      tags: ['Data Sources'],
    }),
    validator('json', Schema.toStandardSchemaV1(VCenterDataSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-sources/vcenters/:id',
    describeRoute({
      description: 'Show vCenter data source details',
      operationId: 'getVcenter',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VCenterDataSourceSchema)),
            },
            credentials: {
              examples: {
                response: { value: { password: '', username: 'administrator@vsphere.local' } },
              },
            },
            enabled: { examples: { response: { value: true } } },
            entity_id: { examples: { response: { value: '18230:902:993642895' } } },
            entity_type: { examples: { response: { value: 'VCenterDataSource' } } },
            fqdn: { examples: { response: { value: null } } },
            ip: { examples: { response: { value: '10.197.17.68' } } },
            nickname: { examples: { response: { value: 'aa' } } },
            notes: { examples: { response: { value: 'ecmp lab' } } },
            proxy_id: { examples: { response: { value: '18230:901:1585583463' } } },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Show vCenter data source details',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-sources/vcenters/:id',
    describeRoute({
      description:
        'Update a vcenter data source. Only nickname, notes and credentials can be updated.',
      operationId: 'updateVcenter',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VCenterDataSourceSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Update a vCenter data source.',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(VCenterDataSourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-sources/vcenters/:id',
    describeRoute({
      description: 'Delete a data source',
      operationId: 'deleteVcenter',
      responses: {
        '204': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Delete a vCenter data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/vcenters/:id/disable',
    describeRoute({
      description: 'Disable a vCenter data source',
      operationId: 'disableVcenter',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Disable a vCenter data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/data-sources/vcenters/:id/enable',
    describeRoute({
      description: 'Enable a vCenter data source',
      operationId: 'enableVcenter',
      responses: {
        '200': { description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Error' },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Enable a vCenter data source',
      tags: ['Data Sources'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
