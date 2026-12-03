import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AutomaticInvitationsListVOSchema,
  ClientWorkgroupExpandVOSchema,
  ClientWorkgroupListVOSchema,
  ContactUserVOSchema,
  ContactsListVOSchema,
  CountryListVOSchema,
  DeactivationReasonListVOSchema,
  EstimateExpandVOSchema,
  EstimateListExpandVOSchema,
  EstimatePOSchema,
  FileListResponseVOSchema,
  HTTPStatusSchema,
  HTTPStatusVOSchema,
  InvoiceDetailListExpandVOSchema,
  InvoiceExpandVOSchema,
  MultiExchangeRateListVOSchema,
  MultiExchangeRatePersistListVOSchema,
  ObjectStateListVOSchema,
  OrderDetailVOSchema,
  OrderDetailWithIndicatorVOSchema,
  OrderExpandWorkgroupLevelVOSchema,
  OrderListVOSchema,
  OrderPOSchema,
  OrderUpdPersistVOSchema,
  OrderVOSchema,
  OrderWorkgroupLevelListVOSchema,
  ProfileImageVOSchema,
  ProjectCategoryListVOSchema,
  ProjectExpandVOSchema,
  ProjectHomeUserFieldsListVOSchema,
  ProjectIdListVOSchema,
  ProjectListVOSchema,
  ProjectPatchPOSchema,
  ProjectPersistVOSchema,
  ProjectStatusListVOSchema,
  ProjectVOSchema,
  PropertyParamListVOSchema,
  QuoteExpandVOSchema,
  QuoteListVOSchema,
  QuoteOfWgLevelSimpleVOSchema,
  QuotePutPersistVOSchema,
  RfeExpandVOSchema,
  RfeListVOSchema,
  RfePOSchema,
  RfqExpandVOSchema,
  RfqListVOSchema,
  RfqVOSchema,
  RoleListVOSchema,
  ShipmentExpandVOSchema,
  ShipmentListVOSchema,
  ShipmentLocationPersistVOSchema,
  ShipmentLocationPostPersistVOSchema,
  ShipmentLocationsPOSTResultVOSchema,
  SpecHTTPStatusVOSchema,
  SpecListVOSchema,
  SpecPersistVOSchema,
  SpecTemplateExpandVOSchema,
  SpecTemplateListVOSchema,
  SpecUpdatePersistVOSchema,
  SpecVOSchema,
  SupplierWorkgroupExpandVOSchema,
  SupplierWorkgroupListVOSchema,
  TaskCreatedVOSchema,
  TaskExpandVOSchema,
  TaskExpandWorkgroupLevelVOSchema,
  TaskListVOSchema,
  TaskPersistVOSchema,
  TaskPriorityListVOSchema,
  TaskStatusListVOSchema,
  TaskTypeListVOSchema,
  TaskWorkgroupLevelListVOSchema,
  TeamMemberBaseInfVOSchema,
  TeamMemberListVOSchema,
  TeamTemplateExpandVOSchema,
  TeamTemplateListVOSchema,
  TimeCardDetailVOSchema,
  TimeCardListVOSchema,
  TimeCardReceivedDetailVOSchema,
  UserDetailsExpandVOSchema,
  WgSpecPrdTypeRegPersistVOSchema,
  WgTaskStatusListVOSchema,
  WorkgroupAttributeListVOSchema,
  WorkgroupExpandVOSchema,
  WorkgroupHTTPStatusVOSchema,
  WorkgroupListVOSchema,
  WorkgroupMembersListVOSchema,
  WorkgroupUpdPersistVOSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/countries',
    describeRoute({
      description: 'List all countries',
      operationId: 'getCountryList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(CountryListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CountryListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(CountryListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(CountryListVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(CountryListVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(CountryListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(CountryListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(CountryListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List all countries',
      tags: ['Country'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups',
    describeRoute({
      description: 'List the workgroups',
      operationId: 'getWorkgroupList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(WorkgroupListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(WorkgroupListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(WorkgroupListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(WorkgroupListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List the workgroups',
      tags: ['Workgroup'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_name: Schema.optionalKey(Schema.String),
          workgroup_types: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/automaticInvitations',
    describeRoute({
      description: "List current user's automatic invitations info ",
      operationId: 'getAutomaticInvitationList',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(AutomaticInvitationsListVOSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AutomaticInvitationsListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(AutomaticInvitationsListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(AutomaticInvitationsListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AutomaticInvitationsListVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(AutomaticInvitationsListVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(AutomaticInvitationsListVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AutomaticInvitationsListVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: "List current user's automatic invitations info ",
      tags: ['My Info'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/billingRecipients',
    describeRoute({
      description: 'List Billing Recipients',
      operationId: 'getBillingRecipients',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ContactsListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactsListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(ContactsListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ContactsListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ContactsListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(ContactsListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(ContactsListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ContactsListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List Billing Recipients',
      tags: ['Contact'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/buyOrders',
    describeRoute({
      description: 'List the buy orders of workgroup',
      operationId: 'getBuyOrderListOfWorkgroup',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List the buy orders of workgroup',
      tags: ['Order'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/buyOrders/:order_id',
    describeRoute({
      description: 'Get a specific buy order of workgroup',
      operationId: 'getBuyOrderOfWorkgroup',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get a specific buy order of workgroup',
      tags: ['Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, order_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups',
    describeRoute({
      description: 'List client workgroups',
      operationId: 'getClientWorkgroupList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ClientWorkgroupListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClientWorkgroupListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(ClientWorkgroupListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ClientWorkgroupListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClientWorkgroupListVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(ClientWorkgroupListVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ClientWorkgroupListVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClientWorkgroupListVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List client workgroups',
      tags: ['Workgroup'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id',
    describeRoute({
      description: 'Get a specific client workgroups',
      operationId: 'getSpecificClientWorkgroup',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ClientWorkgroupExpandVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClientWorkgroupExpandVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(ClientWorkgroupExpandVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ClientWorkgroupExpandVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClientWorkgroupExpandVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(ClientWorkgroupExpandVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ClientWorkgroupExpandVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClientWorkgroupExpandVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get a specific client workgroups',
      tags: ['Workgroup'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, client_workgroup_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectCategory',
    describeRoute({
      description: 'List the project categories of client side',
      operationId: 'getProjectCategoryListOfClient',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ProjectCategoryListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectCategoryListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectCategoryListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectCategoryListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectCategoryListVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectCategoryListVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectCategoryListVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectCategoryListVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '422': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Invalid data',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List the project categories of client side',
      tags: ['Project Category'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, client_workgroup_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectHomeUserFields',
    describeRoute({
      description: 'List projec home user fields of client workgroup',
      operationId: 'getProjectHomeUserFieldListOfClient',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List projec home user fields of client workgroup',
      tags: ['User Fields'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, client_workgroup_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectStatus',
    describeRoute({
      description: 'List the project status of client',
      operationId: 'getProjectStatusOfClient',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ProjectStatusListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectStatusListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectStatusListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectStatusListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectStatusListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(ProjectStatusListVOSchema)) },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectStatusListVOSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ProjectStatusListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List the project status of client',
      tags: ['Project Status'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, client_workgroup_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/contacts',
    describeRoute({
      description: 'List the contacts',
      operationId: 'getContactList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ContactsListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactsListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(ContactsListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ContactsListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ContactsListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(ContactsListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(ContactsListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ContactsListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List the contacts',
      tags: ['Contact'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/contacts/:user_id',
    describeRoute({
      description: 'Contact Info',
      operationId: 'getContactUserInfo',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(UserDetailsExpandVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserDetailsExpandVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(UserDetailsExpandVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(UserDetailsExpandVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UserDetailsExpandVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(UserDetailsExpandVOSchema)) },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(UserDetailsExpandVOSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UserDetailsExpandVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Contact Info',
      tags: ['Contact'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/customTaskStatus',
    describeRoute({
      description: 'Get custom task status of workgroup level',
      operationId: 'getWgTaskStatusListOfWorkgroup',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(WgTaskStatusListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WgTaskStatusListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(WgTaskStatusListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(WgTaskStatusListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(WgTaskStatusListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(WgTaskStatusListVOSchema)) },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(WgTaskStatusListVOSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(WgTaskStatusListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get custom task status of workgroup level',
      tags: ['Task'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/customTaskTypes',
    describeRoute({
      description: 'Get custom task types of workgroup level',
      operationId: 'getCustomTaskTypesOfWg',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(TaskTypeListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TaskTypeListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(TaskTypeListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TaskTypeListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TaskTypeListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(TaskTypeListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(TaskTypeListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TaskTypeListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get custom task types of workgroup level',
      tags: ['Task'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/deactivationReasons',
    describeRoute({
      description: 'List all deactivation reasons',
      operationId: 'getDeactivationReasonList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(DeactivationReasonListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeactivationReasonListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(DeactivationReasonListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(DeactivationReasonListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DeactivationReasonListVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(DeactivationReasonListVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(DeactivationReasonListVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DeactivationReasonListVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List all deactivation reasons',
      tags: ['Deactivation Reason'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/defaultTaskPriority',
    describeRoute({
      description: 'Get default task priority list',
      operationId: 'TaskPriorityList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(TaskPriorityListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TaskPriorityListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(TaskPriorityListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TaskPriorityListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TaskPriorityListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(TaskPriorityListVOSchema)) },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TaskPriorityListVOSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TaskPriorityListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get default task priority list',
      tags: ['Task'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/defaultTaskStatus',
    describeRoute({
      description: 'Get default task status list',
      operationId: 'getDefaultTaskStatusList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(TaskStatusListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TaskStatusListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(TaskStatusListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TaskStatusListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TaskStatusListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(TaskStatusListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(TaskStatusListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TaskStatusListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get default task status list',
      tags: ['Task'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/detail',
    describeRoute({
      description: 'Detail workgroup info',
      operationId: 'getWorkgroupDetail',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(WorkgroupExpandVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupExpandVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupExpandVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupExpandVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupExpandVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(WorkgroupExpandVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(WorkgroupExpandVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(WorkgroupExpandVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Detail workgroup info',
      tags: ['Workgroup'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/detail',
    describeRoute({
      description: 'Update a specific Workgroup',
      operationId: 'putWorkgroup',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(WorkgroupHTTPStatusVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupHTTPStatusVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupHTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupHTTPStatusVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupHTTPStatusVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupHTTPStatusVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupHTTPStatusVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupHTTPStatusVOSchema)),
            },
          },
          description: 'Successful updated',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Update a specific Workgroup',
      tags: ['Workgroup'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(WorkgroupUpdPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/exchangeRate',
    describeRoute({
      description: 'Get Exchange Rate List',
      operationId: 'getExchangeRateList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(MultiExchangeRateListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MultiExchangeRateListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(MultiExchangeRateListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(MultiExchangeRateListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MultiExchangeRateListVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(MultiExchangeRateListVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(MultiExchangeRateListVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(MultiExchangeRateListVOSchema)),
            },
          },
          description: 'Successful updated',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get Exchange Rate List',
      tags: ['Exchange Rate'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/exchangeRate',
    describeRoute({
      description: 'Create Exchange Rates',
      operationId: 'postExchangeRate',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusSchema)),
            },
            'application/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusSchema)) },
          },
          description: 'Successful updated',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Create Exchange Rates',
      tags: ['Exchange Rate'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(MultiExchangeRatePersistListVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/myTimeCards',
    describeRoute({
      description: 'List my time cards',
      operationId: 'getMyTimeCardList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(TimeCardListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TimeCardListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(TimeCardListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TimeCardListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TimeCardListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(TimeCardListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(TimeCardListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TimeCardListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List my time cards',
      tags: ['Time Card'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/myTimeCards/:timeCard_id',
    describeRoute({
      description: 'Get a specific my time cards',
      operationId: 'getMyTimeCard',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(TimeCardDetailVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TimeCardDetailVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(TimeCardDetailVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TimeCardDetailVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TimeCardDetailVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(TimeCardDetailVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(TimeCardDetailVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TimeCardDetailVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get a specific my time cards',
      tags: ['Time Card'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, timeCard_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/productTypes',
    describeRoute({
      description: 'Get product type of workgroup level',
      operationId: 'getProductTypeListOfWorkgroup',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get product type of workgroup level',
      tags: ['Spec'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/productTypesOfSpecTypes',
    describeRoute({
      description: 'Get product type of spec level by workgroupId',
      operationId: 'getSpecProductTypeListOfWorkgroup',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get product type of spec level by workgroupId',
      tags: ['Spec'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/productTypesOfSpecTypes',
    describeRoute({
      description: 'Register product types for spec types',
      operationId: 'postSpecProductTypeListOfWorkgroup',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(WgSpecPrdTypeRegPersistVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WgSpecPrdTypeRegPersistVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(WgSpecPrdTypeRegPersistVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(WgSpecPrdTypeRegPersistVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(WgSpecPrdTypeRegPersistVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(WgSpecPrdTypeRegPersistVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(WgSpecPrdTypeRegPersistVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(WgSpecPrdTypeRegPersistVOSchema)),
            },
          },
          description: 'Successful created',
        },
        '422': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Invalid data',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Register product types for spec types',
      tags: ['Spec'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(WgSpecPrdTypeRegPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/profileImage',
    describeRoute({
      description: 'Upload Profile Image.  A multipart/form-data request with a name "file"',
      operationId: 'uploadProfileImage',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ProfileImageVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProfileImageVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(ProfileImageVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ProfileImageVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ProfileImageVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(ProfileImageVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(ProfileImageVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ProfileImageVOSchema)) },
          },
          description: 'Successful',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Upload Profile Image.  A multipart/form-data request with a name "file"',
      tags: ['My Info'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(Schema.instanceOf(File))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectCategory',
    describeRoute({
      description: 'List the project categories',
      operationId: 'getProjectCategoryList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ProjectCategoryListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectCategoryListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectCategoryListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectCategoryListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectCategoryListVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectCategoryListVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectCategoryListVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectCategoryListVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List the project categories',
      tags: ['Project Category'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectHomeUserFields',
    describeRoute({
      description: 'List projec home user fields',
      operationId: 'getProjectHomeUserFieldsList',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List projec home user fields',
      tags: ['User Fields'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectStatus',
    describeRoute({
      description: 'List the project status',
      operationId: 'getProjectStatus',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ProjectStatusListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectStatusListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectStatusListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectStatusListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectStatusListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(ProjectStatusListVOSchema)) },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectStatusListVOSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ProjectStatusListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List the project status',
      tags: ['Project Status'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects',
    describeRoute({
      description: 'List the projects',
      operationId: 'getProjectList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ProjectListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectListVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ProjectListVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(ProjectListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(ProjectListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ProjectListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List the projects',
      tags: ['Project'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects',
    describeRoute({
      description: 'Create a Project',
      operationId: 'postProject',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ProjectVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectVOSchema)),
            },
            'application/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(ProjectVOSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ProjectVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(ProjectVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(ProjectVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ProjectVOSchema)) },
          },
          description: 'Successful created',
        },
        '422': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Invalid data',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Create a Project',
      tags: ['Project'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ProjectPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    describeRoute({
      description: 'Get a specific Project',
      operationId: 'getProject',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ProjectExpandVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectExpandVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectExpandVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectExpandVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectExpandVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(ProjectExpandVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(ProjectExpandVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ProjectExpandVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get a specific Project',
      tags: ['Project'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    describeRoute({
      description: 'Update a specific Project',
      operationId: 'putProject',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Successful update',
        },
        '422': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Invalid data',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Update a specific Project',
      tags: ['Project'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    describeRoute({
      description: 'Archieve a specific Project',
      operationId: 'deleteProject',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Successful archive',
        },
        '422': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Invalid data',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Archieve a specific Project',
      tags: ['Project'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    describeRoute({
      description: 'Patch a specific Project',
      operationId: 'patchProject',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Successful patch',
        },
        '422': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Invalid data',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Patch a specific Project',
      tags: ['Project'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectPatchPOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders',
    describeRoute({
      description: 'List the buy orders',
      operationId: 'getBuyOrderList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(OrderListVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderListVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(OrderListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderListVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(OrderListVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(OrderListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(OrderListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(OrderListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List the buy orders',
      tags: ['Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders',
    describeRoute({
      description: 'Create a quick buy order',
      operationId: 'postBuyOrder',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(OrderPOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderPOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(OrderPOSchema)),
            },
            'application/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(OrderPOSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(OrderPOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(OrderPOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(OrderPOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(OrderPOSchema)) },
          },
          description: 'Successful created',
        },
        '422': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Invalid data',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Create a quick buy order',
      tags: ['Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OrderPOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders/:order_id',
    describeRoute({
      description: 'Get a specific buy order',
      operationId: 'getBuyOrder',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(OrderDetailVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderDetailVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(OrderDetailVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderDetailVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(OrderDetailVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(OrderDetailVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(OrderDetailVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(OrderDetailVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get a specific buy order',
      tags: ['Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          order_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders/:order_id',
    describeRoute({
      description: 'Update a specific buy order',
      operationId: 'putBuyOrder',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(OrderVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(OrderVOSchema)),
            },
            'application/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(OrderVOSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(OrderVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(OrderVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(OrderVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(OrderVOSchema)) },
          },
          description: 'Successful updated',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Update a specific buy order',
      tags: ['Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          order_id: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OrderUpdPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/children',
    describeRoute({
      description: 'Attach children projects to specific Project',
      operationId: 'attachProject',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Successful update',
        },
        '422': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Invalid data',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Attach children projects to specific Project',
      tags: ['Project'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectIdListVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates',
    describeRoute({
      description: 'List the Estimates',
      operationId: 'getEstimateList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(EstimateListExpandVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EstimateListExpandVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(EstimateListExpandVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(EstimateListExpandVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EstimateListExpandVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(EstimateListExpandVOSchema)) },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(EstimateListExpandVOSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(EstimateListExpandVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List the Estimates',
      tags: ['Estimate'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates',
    describeRoute({
      description: 'Create a Estimate',
      operationId: 'postEstimate',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(EstimatePOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EstimatePOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(EstimatePOSchema)),
            },
            'application/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(EstimatePOSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(EstimatePOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(EstimatePOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(EstimatePOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(EstimatePOSchema)) },
          },
          description: 'Successful create',
        },
        '422': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Invalid data',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Create a Estimate',
      tags: ['Estimate'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EstimatePOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates/:estimate_id',
    describeRoute({
      description: 'Get a specific estimate of project',
      operationId: 'getEstimate',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(EstimateExpandVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EstimateExpandVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(EstimateExpandVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(EstimateExpandVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EstimateExpandVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(EstimateExpandVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(EstimateExpandVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(EstimateExpandVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get a specific estimate of project',
      tags: ['Estimate'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          estimate_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/orders/:order_id',
    describeRoute({
      description: 'List invoices by a specific order',
      operationId: 'getInvoices',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(InvoiceDetailListExpandVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceDetailListExpandVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceDetailListExpandVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceDetailListExpandVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceDetailListExpandVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceDetailListExpandVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceDetailListExpandVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceDetailListExpandVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List invoices by a specific order',
      tags: ['Invoice'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          order_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/:invoice_id',
    describeRoute({
      description: 'List a specific invoice of project Level',
      operationId: 'getInvoice',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(InvoiceExpandVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceExpandVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceExpandVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceExpandVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceExpandVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(InvoiceExpandVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(InvoiceExpandVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvoiceExpandVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List a specific invoice of project Level',
      tags: ['Invoice'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          invoice_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/:invoice_id/files',
    describeRoute({
      description: 'List files of invoice Level',
      operationId: 'getInvoiceFiles',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(FileListResponseVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileListResponseVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(FileListResponseVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(FileListResponseVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(FileListResponseVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(FileListResponseVOSchema)) },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(FileListResponseVOSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(FileListResponseVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List files of invoice Level',
      tags: ['Invoice'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          invoice_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/memberroles/:user_id',
    describeRoute({
      description: 'List all the role options for the user',
      operationId: 'getMemberRoles',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(RoleListVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RoleListVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(RoleListVOSchema)),
            },
            'application/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(RoleListVOSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(RoleListVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(RoleListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(RoleListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(RoleListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List all the role options for the user',
      tags: ['Team Member Role'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          user_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/orders/:order_id',
    describeRoute({
      description: 'Get a specific buy/sell order',
      operationId: 'getOrder',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(OrderDetailWithIndicatorVOSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderDetailWithIndicatorVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(OrderDetailWithIndicatorVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderDetailWithIndicatorVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderDetailWithIndicatorVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(OrderDetailWithIndicatorVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderDetailWithIndicatorVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderDetailWithIndicatorVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get a specific buy/sell order',
      tags: ['Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          order_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/quotes',
    describeRoute({
      description: 'List the quotes',
      operationId: 'getQuoteList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(QuoteListVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(QuoteListVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteListVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(QuoteListVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(QuoteListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(QuoteListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(QuoteListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List the quotes',
      tags: ['Quote'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'quote_state_id, use filters={"quote_state_id":111111}': Schema.optionalKey(
            Schema.String,
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/quotes/:quote_id',
    describeRoute({
      description: 'Get a specific quote of project',
      operationId: 'getQuote',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(QuoteExpandVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteExpandVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteExpandVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteExpandVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(QuoteExpandVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(QuoteExpandVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(QuoteExpandVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(QuoteExpandVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get a specific quote of project',
      tags: ['Quote'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          quote_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/quotes/:quote_id',
    describeRoute({
      description: 'Accept / Reject a Quote',
      operationId: 'putQuote',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Successful updated',
        },
        '422': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Invalid data',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Accept / Reject a Quote',
      tags: ['Quote'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          quote_id: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(QuotePutPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes',
    describeRoute({
      description: 'List the RFES',
      operationId: 'getRfeList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(RfeListVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RfeListVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(RfeListVOSchema)),
            },
            'application/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(RfeListVOSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(RfeListVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(RfeListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(RfeListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(RfeListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List the RFES',
      tags: ['RFE'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes',
    describeRoute({
      description: 'Create a RFE',
      operationId: 'postRfe',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(RfqVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RfqVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(RfqVOSchema)),
            },
            'application/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(RfqVOSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(RfqVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(RfqVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(RfqVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(RfqVOSchema)) },
          },
          description: 'Successful update',
        },
        '422': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Invalid data',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Create a RFE',
      tags: ['RFE'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RfePOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes/:rfe_id',
    describeRoute({
      description: 'Get a specific Rfe',
      operationId: 'getRfe',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(RfeExpandVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RfeExpandVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(RfeExpandVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(RfeExpandVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(RfeExpandVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(RfeExpandVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(RfeExpandVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(RfeExpandVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get a specific Rfe',
      tags: ['RFE'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          rfe_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfqs',
    describeRoute({
      description: 'List the rfqs',
      operationId: 'getRfqList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(RfqListVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RfqListVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(RfqListVOSchema)),
            },
            'application/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(RfqListVOSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(RfqListVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(RfqListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(RfqListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(RfqListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List the rfqs',
      tags: ['Rfq'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfqs/:rfq_id',
    describeRoute({
      description: 'Get a specific Rfq',
      operationId: 'getRfq',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(RfqExpandVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RfqExpandVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(RfqExpandVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(RfqExpandVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(RfqExpandVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(RfqExpandVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(RfqExpandVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(RfqExpandVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get a specific Rfq',
      tags: ['Rfq'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          rfq_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders',
    describeRoute({
      description: 'List the sell orders',
      operationId: 'getSellOrderList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(OrderListVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderListVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(OrderListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderListVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(OrderListVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(OrderListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(OrderListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(OrderListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List the sell orders',
      tags: ['Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders/:order_id',
    describeRoute({
      description: 'Get a specific sell order',
      operationId: 'getSellOrder',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(OrderDetailVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderDetailVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(OrderDetailVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderDetailVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(OrderDetailVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(OrderDetailVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(OrderDetailVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(OrderDetailVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get a specific sell order',
      tags: ['Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          order_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders/:order_id',
    describeRoute({
      description: 'Update / Accept or Reject a specific sell order',
      operationId: 'putSellOrder',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(OrderVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(OrderVOSchema)),
            },
            'application/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(OrderVOSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(OrderVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(OrderVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(OrderVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(OrderVOSchema)) },
          },
          description: 'Successful updated',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Update / Accept or Reject a specific sell order',
      tags: ['Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          order_id: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OrderUpdPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments',
    describeRoute({
      description: 'List shipments of project',
      operationId: 'getShipmentList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ShipmentListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShipmentListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(ShipmentListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ShipmentListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ShipmentListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(ShipmentListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(ShipmentListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ShipmentListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List shipments of project',
      tags: ['Shipment'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments',
    describeRoute({
      description: 'Create a shipment',
      operationId: 'postShipment',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(ShipmentLocationsPOSTResultVOSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShipmentLocationsPOSTResultVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(ShipmentLocationsPOSTResultVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ShipmentLocationsPOSTResultVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ShipmentLocationsPOSTResultVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(ShipmentLocationsPOSTResultVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ShipmentLocationsPOSTResultVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ShipmentLocationsPOSTResultVOSchema)),
            },
          },
          description: 'Successful created',
        },
        '422': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Invalid data',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Create a shipment',
      tags: ['Shipment'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ShipmentLocationPostPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments/:shipment_id',
    describeRoute({
      description: 'Get a specific shipment.',
      operationId: 'getShipment',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ShipmentExpandVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShipmentExpandVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(ShipmentExpandVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ShipmentExpandVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ShipmentExpandVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(ShipmentExpandVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(ShipmentExpandVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ShipmentExpandVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get a specific shipment.',
      tags: ['Shipment'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          shipment_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments/:shipment_id/locations/:location_id',
    describeRoute({
      description: 'Update a specific shipment location',
      operationId: 'putShipmentLocation',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Update successfully',
        },
        '422': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Invalid data',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Update a specific shipment location',
      tags: ['Shipment'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          shipment_id: Schema.String,
          location_id: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ShipmentLocationPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs',
    describeRoute({
      description: 'List specs of project Level',
      operationId: 'getSpecList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(SpecListVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SpecListVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(SpecListVOSchema)),
            },
            'application/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(SpecListVOSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(SpecListVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(SpecListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(SpecListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SpecListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List specs of project Level',
      tags: ['Spec'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs',
    describeRoute({
      description: 'Create a Spec',
      operationId: 'postSpec',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(SpecVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SpecVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(SpecVOSchema)),
            },
            'application/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(SpecVOSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(SpecVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(SpecVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(SpecVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SpecVOSchema)) },
          },
          description: 'Successful created',
        },
        '422': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Invalid data',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Create a Spec',
      tags: ['Spec'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SpecPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    describeRoute({
      description: 'List a specific spec of project Level',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(SpecListVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SpecListVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(SpecListVOSchema)),
            },
            'application/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(SpecListVOSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(SpecListVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(SpecListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(SpecListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SpecListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List a specific spec of project Level',
      tags: ['Spec'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          spec_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    describeRoute({
      description: 'Update a specific Spec',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema)) },
          },
          description: 'Successful updated',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Update a specific Spec',
      tags: ['Spec'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          spec_id: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SpecUpdatePersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks',
    describeRoute({
      description: 'Get task list of project level',
      operationId: 'getTaskListOfProject',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(TaskListVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskListVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(TaskListVOSchema)),
            },
            'application/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(TaskListVOSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(TaskListVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(TaskListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(TaskListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TaskListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get task list of project level',
      tags: ['Task'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks',
    describeRoute({
      description: 'Create a new task',
      operationId: 'postTaskForProject',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(TaskCreatedVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TaskCreatedVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(TaskCreatedVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TaskCreatedVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(TaskCreatedVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(TaskCreatedVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(TaskCreatedVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TaskCreatedVOSchema)) },
          },
          description: 'Successful created',
        },
        '422': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Invalid data',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Create a new task',
      tags: ['Task'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks/:task_id',
    describeRoute({
      description: 'Get a sepcific task of project level',
      operationId: 'getTaskOfProject',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(TaskExpandVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskExpandVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(TaskExpandVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TaskExpandVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(TaskExpandVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(TaskExpandVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(TaskExpandVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TaskExpandVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get a sepcific task of project level',
      tags: ['Task'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          task_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teamMembersOfClientProject',
    describeRoute({
      description: 'List team member of client project side.',
      operationId: 'getTeamMemberListOfClientProject',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(TeamMemberListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(TeamMemberListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(TeamMemberListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TeamMemberListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List team member of client project side.',
      tags: ['Team Member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    describeRoute({
      description: 'List team member of project.',
      operationId: 'getTeamMemberListOfProject',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(TeamMemberListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(TeamMemberListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(TeamMemberListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TeamMemberListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List team member of project.',
      tags: ['Team Member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    describeRoute({
      description: 'Deprecated, please use 1.1 Version',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema)) },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '422': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Invalid data',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Deprecated, please use 1.1 Version',
      tags: ['Team Member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ContactUserVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers/:teammember_id',
    describeRoute({
      description: 'Delete a team member for the specific project.',
      operationId: 'deleteTeamMemberOfProject',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema)) },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Delete a team member for the specific project.',
      tags: ['Team Member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          teammember_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/quoteStates',
    describeRoute({
      description: 'List the quote states',
      operationId: 'getQuoteStateList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ObjectStateListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectStateListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectStateListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectStateListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectStateListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(ObjectStateListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(ObjectStateListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ObjectStateListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List the quote states',
      tags: ['Quote'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/quotes',
    describeRoute({
      description: 'List the quotes of workgroup level',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(QuoteOfWgLevelSimpleVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteOfWgLevelSimpleVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteOfWgLevelSimpleVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteOfWgLevelSimpleVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteOfWgLevelSimpleVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteOfWgLevelSimpleVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteOfWgLevelSimpleVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(QuoteOfWgLevelSimpleVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List the quotes of workgroup level',
      tags: ['Quote'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'quote_state_id, use filters={"quote_state_id":111111}': Schema.optionalKey(
            Schema.String,
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/receivedTimeCards',
    describeRoute({
      description: 'List received time cards',
      operationId: 'getReceivedTimeCardList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(TimeCardListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TimeCardListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(TimeCardListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TimeCardListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TimeCardListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(TimeCardListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(TimeCardListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TimeCardListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List received time cards',
      tags: ['Time Card'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/receivedTimeCards/:timeCard_id',
    describeRoute({
      description: 'List a specific received time cards',
      operationId: 'getReceivedTimeCard',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(TimeCardReceivedDetailVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TimeCardReceivedDetailVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(TimeCardReceivedDetailVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TimeCardReceivedDetailVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TimeCardReceivedDetailVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(TimeCardReceivedDetailVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TimeCardReceivedDetailVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TimeCardReceivedDetailVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List a specific received time cards',
      tags: ['Time Card'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, timeCard_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/sellOrders',
    describeRoute({
      description: 'List the sell orders of workgrop',
      operationId: 'getSellOrderListOfWorkgroup',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List the sell orders of workgrop',
      tags: ['Order'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/sellOrders/:order_id',
    describeRoute({
      description: 'Get a specific sell order',
      operationId: 'getSellOrderOfWorkgroup',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get a specific sell order',
      tags: ['Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, order_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTemplates',
    describeRoute({
      description: 'List Spec Templates of Workgroup Level ',
      operationId: 'getSpecTemplateList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(SpecTemplateListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpecTemplateListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(SpecTemplateListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(SpecTemplateListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SpecTemplateListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(SpecTemplateListVOSchema)) },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(SpecTemplateListVOSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SpecTemplateListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List Spec Templates of Workgroup Level ',
      tags: ['Spec Template'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTemplates/:spec_template_id',
    describeRoute({
      description: 'Get a specific Spec Template',
      operationId: 'getSpecTemplate',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(SpecTemplateExpandVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpecTemplateExpandVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(SpecTemplateExpandVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(SpecTemplateExpandVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SpecTemplateExpandVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(SpecTemplateExpandVOSchema)) },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(SpecTemplateExpandVOSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SpecTemplateExpandVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get a specific Spec Template',
      tags: ['Spec Template'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, spec_template_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTypes/:spec_type_id/specTypeFields',
    describeRoute({
      description: 'Get Spec Type Fields',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(PropertyParamListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PropertyParamListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(PropertyParamListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(PropertyParamListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(PropertyParamListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(PropertyParamListVOSchema)) },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(PropertyParamListVOSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(PropertyParamListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get Spec Type Fields',
      tags: ['Spec'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, spec_type_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/supplierWorkgroups',
    describeRoute({
      description: 'List supplier workgroups',
      operationId: 'getSupplierWorkgroupList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(SupplierWorkgroupListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SupplierWorkgroupListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(SupplierWorkgroupListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(SupplierWorkgroupListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SupplierWorkgroupListVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(SupplierWorkgroupListVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(SupplierWorkgroupListVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SupplierWorkgroupListVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List supplier workgroups',
      tags: ['Workgroup'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/supplierWorkgroups/:bu_supplier_workgroup_id',
    describeRoute({
      description: 'Get the specific supplier of My Group',
      operationId: 'getSupplierWorkgroupDetail',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(SupplierWorkgroupExpandVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SupplierWorkgroupExpandVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(SupplierWorkgroupExpandVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(SupplierWorkgroupExpandVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SupplierWorkgroupExpandVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(SupplierWorkgroupExpandVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(SupplierWorkgroupExpandVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SupplierWorkgroupExpandVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get the specific supplier of My Group',
      tags: ['Workgroup'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, bu_supplier_workgroup_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/taskTypes',
    describeRoute({
      description: 'Get task types of workgroup level',
      operationId: 'getTaskTypesOfWorkgroup',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(TaskTypeListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TaskTypeListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(TaskTypeListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TaskTypeListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TaskTypeListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(TaskTypeListVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(TaskTypeListVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TaskTypeListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get task types of workgroup level',
      tags: ['Task'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/tasks',
    describeRoute({
      description: 'Get task list of workgroup level',
      operationId: 'getTaskListOfWorkgroup',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(TaskWorkgroupLevelListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TaskWorkgroupLevelListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(TaskWorkgroupLevelListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TaskWorkgroupLevelListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TaskWorkgroupLevelListVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(TaskWorkgroupLevelListVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TaskWorkgroupLevelListVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TaskWorkgroupLevelListVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get task list of workgroup level',
      tags: ['Task'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/tasks/:task_id',
    describeRoute({
      description: 'Get a sepcific task of workgroup level',
      operationId: 'getTaskOfWorkgroup',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(TaskExpandWorkgroupLevelVOSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TaskExpandWorkgroupLevelVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(TaskExpandWorkgroupLevelVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TaskExpandWorkgroupLevelVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TaskExpandWorkgroupLevelVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(TaskExpandWorkgroupLevelVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TaskExpandWorkgroupLevelVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TaskExpandWorkgroupLevelVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get a sepcific task of workgroup level',
      tags: ['Task'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, task_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/teamTemplates',
    describeRoute({
      description: "List current user's team templates info ",
      operationId: 'getTeamTemplateList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(TeamTemplateListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamTemplateListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(TeamTemplateListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TeamTemplateListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TeamTemplateListVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(TeamTemplateListVOSchema)) },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TeamTemplateListVOSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TeamTemplateListVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: "List current user's team templates info ",
      tags: ['My Info'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/teamTemplates/:team_template_id',
    describeRoute({
      description: "Get current user's team template detal info ",
      operationId: 'getTeamTemplateDetail',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(TeamTemplateExpandVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamTemplateExpandVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(TeamTemplateExpandVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TeamTemplateExpandVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TeamTemplateExpandVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(TeamTemplateExpandVOSchema)) },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(TeamTemplateExpandVOSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TeamTemplateExpandVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: "Get current user's team template detal info ",
      tags: ['My Info'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, team_template_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/workgroupMembers',
    describeRoute({
      description: 'List the workgroup members',
      operationId: 'getWorkgroupMemberList',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(WorkgroupMembersListVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupMembersListVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupMembersListVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupMembersListVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupMembersListVOSchema)),
            },
            'text/csv': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupMembersListVOSchema)),
            },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupMembersListVOSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkgroupMembersListVOSchema)),
            },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List the workgroup members',
      tags: ['Workgroup Members'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/workgroupMembers/:user_id',
    describeRoute({
      description: 'Workgroup Member Info',
      operationId: 'getWorkgroupMemberInfo',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(UserDetailsExpandVOSchema)) },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserDetailsExpandVOSchema)),
            },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(UserDetailsExpandVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(UserDetailsExpandVOSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UserDetailsExpandVOSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(UserDetailsExpandVOSchema)) },
            'text/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(UserDetailsExpandVOSchema)),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UserDetailsExpandVOSchema)) },
          },
          description: 'Successful retrieval',
        },
        '404': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'There are not any result matching your search condition',
        },
        '500': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'application/x-json-smile': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)),
            },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(HTTPStatusVOSchema)) },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Workgroup Member Info',
      tags: ['Workgroup Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
