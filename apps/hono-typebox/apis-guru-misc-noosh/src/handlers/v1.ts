import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        workgroup_name: Type.Optional(Type.String()),
        workgroup_types: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/automaticInvitations',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/billingRecipients',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/buyOrders',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/buyOrders/:order_id',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), order_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id',
    tbValidator(
      'param',
      Type.Object({ workgroup_id: Type.String(), client_workgroup_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectCategory',
    tbValidator(
      'param',
      Type.Object({ workgroup_id: Type.String(), client_workgroup_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectHomeUserFields',
    tbValidator(
      'param',
      Type.Object({ workgroup_id: Type.String(), client_workgroup_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectStatus',
    tbValidator(
      'param',
      Type.Object({ workgroup_id: Type.String(), client_workgroup_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/contacts',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/contacts/:user_id',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/customTaskStatus',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/customTaskTypes',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/deactivationReasons',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/defaultTaskPriority',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/defaultTaskStatus',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/detail',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/detail',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    tbValidator('json', WorkgroupUpdPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/exchangeRate',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/exchangeRate',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    tbValidator('json', MultiExchangeRatePersistListVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/myTimeCards',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/myTimeCards/:timeCard_id',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), timeCard_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/productTypes',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/productTypesOfSpecTypes',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/productTypesOfSpecTypes',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    tbValidator('json', WgSpecPrdTypeRegPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/profileImage',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    tbValidator('json', Type.String()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectCategory',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectHomeUserFields',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectStatus',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    tbValidator('json', ProjectPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    tbValidator('json', ProjectPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    tbValidator('json', ProjectPatchPOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    tbValidator('json', OrderPOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders/:order_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        order_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders/:order_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        order_id: Type.String(),
      }),
    ),
    tbValidator('json', OrderUpdPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/children',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    tbValidator('json', ProjectIdListVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    tbValidator('json', EstimatePOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates/:estimate_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        estimate_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/orders/:order_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        order_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/:invoice_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        invoice_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/:invoice_id/files',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        invoice_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/memberroles/:user_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        user_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/orders/:order_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        order_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/quotes',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'quote_state_id, use filters={"quote_state_id":111111}': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/quotes/:quote_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        quote_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/quotes/:quote_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        quote_id: Type.String(),
      }),
    ),
    tbValidator('json', QuotePutPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    tbValidator('json', RfePOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes/:rfe_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        rfe_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfqs',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfqs/:rfq_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        rfq_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders/:order_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        order_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders/:order_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        order_id: Type.String(),
      }),
    ),
    tbValidator('json', OrderUpdPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    tbValidator('json', ShipmentLocationPostPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments/:shipment_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        shipment_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments/:shipment_id/locations/:location_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        shipment_id: Type.String(),
        location_id: Type.String(),
      }),
    ),
    tbValidator('json', ShipmentLocationPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    tbValidator('json', SpecPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        spec_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        spec_id: Type.String(),
      }),
    ),
    tbValidator('json', SpecUpdatePersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    tbValidator('json', TaskPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks/:task_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        task_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teamMembersOfClientProject',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), project_id: Type.String() })),
    tbValidator('json', ContactUserVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers/:teammember_id',
    tbValidator(
      'param',
      Type.Object({
        workgroup_id: Type.String(),
        project_id: Type.String(),
        teammember_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/quoteStates',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/quotes',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'quote_state_id, use filters={"quote_state_id":111111}': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/receivedTimeCards',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/receivedTimeCards/:timeCard_id',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), timeCard_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/sellOrders',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/sellOrders/:order_id',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), order_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTemplates',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTemplates/:spec_template_id',
    tbValidator(
      'param',
      Type.Object({ workgroup_id: Type.String(), spec_template_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTypes/:spec_type_id/specTypeFields',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), spec_type_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/supplierWorkgroups',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/supplierWorkgroups/:bu_supplier_workgroup_id',
    tbValidator(
      'param',
      Type.Object({ workgroup_id: Type.String(), bu_supplier_workgroup_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/taskTypes',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/tasks',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/tasks/:task_id',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), task_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/teamTemplates',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/teamTemplates/:team_template_id',
    tbValidator(
      'param',
      Type.Object({ workgroup_id: Type.String(), team_template_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/workgroupMembers',
    tbValidator('param', Type.Object({ workgroup_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/workgroupMembers/:user_id',
    tbValidator('param', Type.Object({ workgroup_id: Type.String(), user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
