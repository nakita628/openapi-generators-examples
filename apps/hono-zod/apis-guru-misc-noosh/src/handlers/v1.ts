import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        workgroup_name: z.string().exactOptional(),
        workgroup_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/automaticInvitations',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/billingRecipients',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/buyOrders',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/buyOrders/:order_id',
    sValidator('param', z.object({ workgroup_id: z.string(), order_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id',
    sValidator('param', z.object({ workgroup_id: z.string(), client_workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectCategory',
    sValidator('param', z.object({ workgroup_id: z.string(), client_workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectHomeUserFields',
    sValidator('param', z.object({ workgroup_id: z.string(), client_workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectStatus',
    sValidator('param', z.object({ workgroup_id: z.string(), client_workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/contacts',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/contacts/:user_id',
    sValidator('param', z.object({ workgroup_id: z.string(), user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/customTaskStatus',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/customTaskTypes',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/deactivationReasons',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/defaultTaskPriority',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/defaultTaskStatus',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/detail',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/detail',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    sValidator('json', WorkgroupUpdPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/exchangeRate',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/exchangeRate',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    sValidator('json', MultiExchangeRatePersistListVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/myTimeCards',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/myTimeCards/:timeCard_id',
    sValidator('param', z.object({ workgroup_id: z.string(), timeCard_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/productTypes',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/productTypesOfSpecTypes',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/productTypesOfSpecTypes',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    sValidator('json', WgSpecPrdTypeRegPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/profileImage',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    sValidator('json', z.file()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectCategory',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectHomeUserFields',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectStatus',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    sValidator('json', ProjectPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    sValidator('json', ProjectPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    sValidator('json', ProjectPatchPOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    sValidator('json', OrderPOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders/:order_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders/:order_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }),
    ),
    sValidator('json', OrderUpdPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/children',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    sValidator('json', ProjectIdListVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    sValidator('json', EstimatePOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates/:estimate_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), estimate_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/orders/:order_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/:invoice_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), invoice_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/:invoice_id/files',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), invoice_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/memberroles/:user_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), user_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/orders/:order_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/quotes',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    sValidator(
      'query',
      z.object({
        'quote_state_id, use filters={"quote_state_id":111111}': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/quotes/:quote_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), quote_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/quotes/:quote_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), quote_id: z.string() }),
    ),
    sValidator('json', QuotePutPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    sValidator('json', RfePOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes/:rfe_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), rfe_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfqs',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfqs/:rfq_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), rfq_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders/:order_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders/:order_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }),
    ),
    sValidator('json', OrderUpdPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    sValidator('json', ShipmentLocationPostPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments/:shipment_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), shipment_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments/:shipment_id/locations/:location_id',
    sValidator(
      'param',
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        shipment_id: z.string(),
        location_id: z.string(),
      }),
    ),
    sValidator('json', ShipmentLocationPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    sValidator('json', SpecPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), spec_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), spec_id: z.string() }),
    ),
    sValidator('json', SpecUpdatePersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    sValidator('json', TaskPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks/:task_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), task_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teamMembersOfClientProject',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    sValidator('param', z.object({ workgroup_id: z.string(), project_id: z.string() })),
    sValidator('json', ContactUserVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers/:teammember_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), project_id: z.string(), teammember_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/quoteStates',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/quotes',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    sValidator(
      'query',
      z.object({
        'quote_state_id, use filters={"quote_state_id":111111}': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/receivedTimeCards',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/receivedTimeCards/:timeCard_id',
    sValidator('param', z.object({ workgroup_id: z.string(), timeCard_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/sellOrders',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/sellOrders/:order_id',
    sValidator('param', z.object({ workgroup_id: z.string(), order_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTemplates',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTemplates/:spec_template_id',
    sValidator('param', z.object({ workgroup_id: z.string(), spec_template_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTypes/:spec_type_id/specTypeFields',
    sValidator('param', z.object({ workgroup_id: z.string(), spec_type_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/supplierWorkgroups',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/supplierWorkgroups/:bu_supplier_workgroup_id',
    sValidator(
      'param',
      z.object({ workgroup_id: z.string(), bu_supplier_workgroup_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/taskTypes',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/tasks',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/tasks/:task_id',
    sValidator('param', z.object({ workgroup_id: z.string(), task_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/teamTemplates',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/teamTemplates/:team_template_id',
    sValidator('param', z.object({ workgroup_id: z.string(), team_template_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/workgroupMembers',
    sValidator('param', z.object({ workgroup_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/workgroupMembers/:user_id',
    sValidator('param', z.object({ workgroup_id: z.string(), user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
