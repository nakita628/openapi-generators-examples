import { Hono } from 'hono'
import {
  getIncidentWorkflowsHandler,
  postIncidentWorkflowsHandler,
  getIncidentWorkflowsIdHandler,
  putIncidentWorkflowsIdHandler,
  deleteIncidentWorkflowsIdHandler,
  postIncidentWorkflowsIdInstancesHandler,
  getIncidentWorkflowsActionsHandler,
  getIncidentWorkflowsActionsIdHandler,
  getIncidentWorkflowsTriggersHandler,
  postIncidentWorkflowsTriggersHandler,
  getIncidentWorkflowsTriggersIdHandler,
  putIncidentWorkflowsTriggersIdHandler,
  deleteIncidentWorkflowsTriggersIdHandler,
  postIncidentWorkflowsTriggersIdServicesHandler,
  deleteIncidentWorkflowsTriggersTriggerIdServicesServiceIdHandler,
} from '../routes'

export const incidentWorkflowsHandler = new Hono()
  .get(
    '/incident_workflows',
    getIncidentWorkflowsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/incident_workflows',
    postIncidentWorkflowsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incident_workflows/:id',
    getIncidentWorkflowsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/incident_workflows/:id',
    putIncidentWorkflowsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/incident_workflows/:id',
    deleteIncidentWorkflowsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/incident_workflows/:id/instances',
    postIncidentWorkflowsIdInstancesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incident_workflows/actions',
    getIncidentWorkflowsActionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incident_workflows/actions/:id',
    getIncidentWorkflowsActionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incident_workflows/triggers',
    getIncidentWorkflowsTriggersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/incident_workflows/triggers',
    postIncidentWorkflowsTriggersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incident_workflows/triggers/:id',
    getIncidentWorkflowsTriggersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/incident_workflows/triggers/:id',
    putIncidentWorkflowsTriggersIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/incident_workflows/triggers/:id',
    deleteIncidentWorkflowsTriggersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/incident_workflows/triggers/:id/services',
    postIncidentWorkflowsTriggersIdServicesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/incident_workflows/triggers/:trigger_id/services/:service_id',
    deleteIncidentWorkflowsTriggersTriggerIdServicesServiceIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
