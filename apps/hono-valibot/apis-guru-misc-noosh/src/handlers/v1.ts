import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          workgroup_name: v.string(),
          workgroup_types: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/automaticInvitations',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/billingRecipients',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/buyOrders',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/buyOrders/:order_id',
    sValidator('param', v.object({ workgroup_id: v.string(), order_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id',
    sValidator('param', v.object({ workgroup_id: v.string(), client_workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectCategory',
    sValidator('param', v.object({ workgroup_id: v.string(), client_workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectHomeUserFields',
    sValidator('param', v.object({ workgroup_id: v.string(), client_workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectStatus',
    sValidator('param', v.object({ workgroup_id: v.string(), client_workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/contacts',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/contacts/:user_id',
    sValidator('param', v.object({ workgroup_id: v.string(), user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/customTaskStatus',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/customTaskTypes',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/deactivationReasons',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/defaultTaskPriority',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/defaultTaskStatus',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/detail',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/detail',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    sValidator('json', WorkgroupUpdPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/exchangeRate',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/exchangeRate',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    sValidator('json', MultiExchangeRatePersistListVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/myTimeCards',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/myTimeCards/:timeCard_id',
    sValidator('param', v.object({ workgroup_id: v.string(), timeCard_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/productTypes',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/productTypesOfSpecTypes',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/productTypesOfSpecTypes',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    sValidator('json', WgSpecPrdTypeRegPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/profileImage',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    sValidator('json', v.file()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectCategory',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectHomeUserFields',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectStatus',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    sValidator('json', ProjectPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    sValidator('json', ProjectPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    sValidator('json', ProjectPatchPOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    sValidator('json', OrderPOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders/:order_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), order_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders/:order_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), order_id: v.string() }),
    ),
    sValidator('json', OrderUpdPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/children',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    sValidator('json', ProjectIdListVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    sValidator('json', EstimatePOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates/:estimate_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), estimate_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/orders/:order_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), order_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/:invoice_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), invoice_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/:invoice_id/files',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), invoice_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/memberroles/:user_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), user_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/orders/:order_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), order_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/quotes',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ 'quote_state_id, use filters={"quote_state_id":111111}': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/quotes/:quote_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), quote_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/quotes/:quote_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), quote_id: v.string() }),
    ),
    sValidator('json', QuotePutPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    sValidator('json', RfePOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes/:rfe_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), rfe_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfqs',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfqs/:rfq_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), rfq_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders/:order_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), order_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders/:order_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), order_id: v.string() }),
    ),
    sValidator('json', OrderUpdPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    sValidator('json', ShipmentLocationPostPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments/:shipment_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), shipment_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments/:shipment_id/locations/:location_id',
    sValidator(
      'param',
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        shipment_id: v.string(),
        location_id: v.string(),
      }),
    ),
    sValidator('json', ShipmentLocationPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    sValidator('json', SpecPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), spec_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), spec_id: v.string() }),
    ),
    sValidator('json', SpecUpdatePersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    sValidator('json', TaskPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks/:task_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), task_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teamMembersOfClientProject',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    sValidator('param', v.object({ workgroup_id: v.string(), project_id: v.string() })),
    sValidator('json', ContactUserVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers/:teammember_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), project_id: v.string(), teammember_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/quoteStates',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/quotes',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ 'quote_state_id, use filters={"quote_state_id":111111}': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/receivedTimeCards',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/receivedTimeCards/:timeCard_id',
    sValidator('param', v.object({ workgroup_id: v.string(), timeCard_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/sellOrders',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/sellOrders/:order_id',
    sValidator('param', v.object({ workgroup_id: v.string(), order_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTemplates',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTemplates/:spec_template_id',
    sValidator('param', v.object({ workgroup_id: v.string(), spec_template_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTypes/:spec_type_id/specTypeFields',
    sValidator('param', v.object({ workgroup_id: v.string(), spec_type_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/supplierWorkgroups',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/supplierWorkgroups/:bu_supplier_workgroup_id',
    sValidator(
      'param',
      v.object({ workgroup_id: v.string(), bu_supplier_workgroup_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/taskTypes',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/tasks',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/tasks/:task_id',
    sValidator('param', v.object({ workgroup_id: v.string(), task_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/teamTemplates',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/teamTemplates/:team_template_id',
    sValidator('param', v.object({ workgroup_id: v.string(), team_template_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/workgroupMembers',
    sValidator('param', v.object({ workgroup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/workgroupMembers/:user_id',
    sValidator('param', v.object({ workgroup_id: v.string(), user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
