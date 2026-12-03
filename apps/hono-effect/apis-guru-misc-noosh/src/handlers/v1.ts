import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  ContactUserVOSchema,
  EstimatePOSchema,
  MultiExchangeRatePersistListVOSchema,
  OrderPOSchema,
  OrderUpdPersistVOSchema,
  ProjectIdListVOSchema,
  ProjectPatchPOSchema,
  ProjectPersistVOSchema,
  QuotePutPersistVOSchema,
  RfePOSchema,
  ShipmentLocationPersistVOSchema,
  ShipmentLocationPostPersistVOSchema,
  SpecPersistVOSchema,
  SpecUpdatePersistVOSchema,
  TaskPersistVOSchema,
  WgSpecPrdTypeRegPersistVOSchema,
  WorkgroupUpdPersistVOSchema,
} from '../components'

export const v1Handler = new Hono()
  .get('/v1/countries', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/workgroups',
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/billingRecipients',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/buyOrders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/buyOrders/:order_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, order_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, client_workgroup_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectCategory',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, client_workgroup_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectHomeUserFields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, client_workgroup_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectStatus',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, client_workgroup_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/contacts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/contacts/:user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/customTaskStatus',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/customTaskTypes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/deactivationReasons',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/defaultTaskPriority',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/defaultTaskStatus',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/detail',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/detail',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(WorkgroupUpdPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/exchangeRate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/exchangeRate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(MultiExchangeRatePersistListVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/myTimeCards',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/myTimeCards/:timeCard_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, timeCard_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/productTypes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/productTypesOfSpecTypes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/productTypesOfSpecTypes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(WgSpecPrdTypeRegPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/profileImage',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.instanceOf(File))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectCategory',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectHomeUserFields',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectStatus',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ProjectPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectPatchPOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrderPOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders/:order_id',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          order_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrderUpdPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/children',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProjectIdListVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EstimatePOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates/:estimate_id',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          quote_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(QuotePutPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RfePOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes/:rfe_id',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfqs/:rfq_id',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders/:order_id',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          order_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrderUpdPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ShipmentLocationPostPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments/:shipment_id',
    sValidator(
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
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(ShipmentLocationPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SpecPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          spec_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SpecUpdatePersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TaskPersistVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks/:task_id',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ContactUserVOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers/:teammember_id',
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/quotes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/receivedTimeCards/:timeCard_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, timeCard_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/sellOrders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/sellOrders/:order_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, order_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTemplates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTemplates/:spec_template_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, spec_template_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTypes/:spec_type_id/specTypeFields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, spec_type_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/supplierWorkgroups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/supplierWorkgroups/:bu_supplier_workgroup_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, bu_supplier_workgroup_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/taskTypes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/tasks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/tasks/:task_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, task_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/teamTemplates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/teamTemplates/:team_template_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, team_template_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/workgroupMembers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/workgroupMembers/:user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
