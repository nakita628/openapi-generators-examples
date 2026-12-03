import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'workgroup_name?': 'string',
        'workgroup_types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/automaticInvitations',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/billingRecipients',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/buyOrders',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/buyOrders/:order_id',
    sValidator('param', type({ workgroup_id: 'string', order_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id',
    sValidator('param', type({ workgroup_id: 'string', client_workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectCategory',
    sValidator('param', type({ workgroup_id: 'string', client_workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectHomeUserFields',
    sValidator('param', type({ workgroup_id: 'string', client_workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectStatus',
    sValidator('param', type({ workgroup_id: 'string', client_workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/contacts',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/contacts/:user_id',
    sValidator('param', type({ workgroup_id: 'string', user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/customTaskStatus',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/customTaskTypes',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/deactivationReasons',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/defaultTaskPriority',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/defaultTaskStatus',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/detail',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/detail',
    sValidator('param', type({ workgroup_id: 'string' })),
    sValidator('json', WorkgroupUpdPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/exchangeRate',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/exchangeRate',
    sValidator('param', type({ workgroup_id: 'string' })),
    sValidator('json', MultiExchangeRatePersistListVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/myTimeCards',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/myTimeCards/:timeCard_id',
    sValidator('param', type({ workgroup_id: 'string', timeCard_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/productTypes',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/productTypesOfSpecTypes',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/productTypesOfSpecTypes',
    sValidator('param', type({ workgroup_id: 'string' })),
    sValidator('json', WgSpecPrdTypeRegPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/profileImage',
    sValidator('param', type({ workgroup_id: 'string' })),
    sValidator('json', type('File')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectCategory',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectHomeUserFields',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectStatus',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects',
    sValidator('param', type({ workgroup_id: 'string' })),
    sValidator('json', ProjectPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    sValidator('json', ProjectPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    sValidator('json', ProjectPatchPOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    sValidator('json', OrderPOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders/:order_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string', order_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders/:order_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string', order_id: 'string' })),
    sValidator('json', OrderUpdPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/children',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    sValidator('json', ProjectIdListVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    sValidator('json', EstimatePOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates/:estimate_id',
    sValidator(
      'param',
      type({ workgroup_id: 'string', project_id: 'string', estimate_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/orders/:order_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string', order_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/:invoice_id',
    sValidator(
      'param',
      type({ workgroup_id: 'string', project_id: 'string', invoice_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/:invoice_id/files',
    sValidator(
      'param',
      type({ workgroup_id: 'string', project_id: 'string', invoice_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/memberroles/:user_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string', user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/orders/:order_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string', order_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/quotes',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    sValidator(
      'query',
      type({ 'quote_state_id, use filters={"quote_state_id":111111}?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/quotes/:quote_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string', quote_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/quotes/:quote_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string', quote_id: 'string' })),
    sValidator('json', QuotePutPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    sValidator('json', RfePOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes/:rfe_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string', rfe_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfqs',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfqs/:rfq_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string', rfq_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders/:order_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string', order_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders/:order_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string', order_id: 'string' })),
    sValidator('json', OrderUpdPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    sValidator('json', ShipmentLocationPostPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments/:shipment_id',
    sValidator(
      'param',
      type({ workgroup_id: 'string', project_id: 'string', shipment_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments/:shipment_id/locations/:location_id',
    sValidator(
      'param',
      type({
        workgroup_id: 'string',
        project_id: 'string',
        shipment_id: 'string',
        location_id: 'string',
      }),
    ),
    sValidator('json', ShipmentLocationPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    sValidator('json', SpecPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string', spec_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string', spec_id: 'string' })),
    sValidator('json', SpecUpdatePersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    sValidator('json', TaskPersistVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks/:task_id',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string', task_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teamMembersOfClientProject',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    sValidator('param', type({ workgroup_id: 'string', project_id: 'string' })),
    sValidator('json', ContactUserVOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers/:teammember_id',
    sValidator(
      'param',
      type({ workgroup_id: 'string', project_id: 'string', teammember_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/quoteStates',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/quotes',
    sValidator('param', type({ workgroup_id: 'string' })),
    sValidator(
      'query',
      type({ 'quote_state_id, use filters={"quote_state_id":111111}?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/receivedTimeCards',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/receivedTimeCards/:timeCard_id',
    sValidator('param', type({ workgroup_id: 'string', timeCard_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/sellOrders',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/sellOrders/:order_id',
    sValidator('param', type({ workgroup_id: 'string', order_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTemplates',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTemplates/:spec_template_id',
    sValidator('param', type({ workgroup_id: 'string', spec_template_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTypes/:spec_type_id/specTypeFields',
    sValidator('param', type({ workgroup_id: 'string', spec_type_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/supplierWorkgroups',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/supplierWorkgroups/:bu_supplier_workgroup_id',
    sValidator('param', type({ workgroup_id: 'string', bu_supplier_workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/taskTypes',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/tasks',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/tasks/:task_id',
    sValidator('param', type({ workgroup_id: 'string', task_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/teamTemplates',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/teamTemplates/:team_template_id',
    sValidator('param', type({ workgroup_id: 'string', team_template_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/workgroupMembers',
    sValidator('param', type({ workgroup_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workgroups/:workgroup_id/workgroupMembers/:user_id',
    sValidator('param', type({ workgroup_id: 'string', user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
