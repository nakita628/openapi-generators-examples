import { Elysia, t } from 'elysia'
import { SREMemorySchema } from '../../components/schemas'
import { SreAgentModel } from './model'

export const sreAgent = new Elysia()
  .model({ SREMemory: SREMemorySchema })
  .get('/sre_agent/memories', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SreAgentModel.listSreMemoriesQuery,
    headers: SreAgentModel.listSreMemoriesHeaders,
    response: {
      200: SreAgentModel.listSreMemoriesResponse200,
      401: SreAgentModel.listSreMemoriesResponse401,
      403: SreAgentModel.listSreMemoriesResponse403,
      429: SreAgentModel.listSreMemoriesResponse429,
    },
    detail: {
      tags: ['SRE Agent'],
      summary: 'List SRE Agent memories',
      description:
        'Search SRE Agent memories for the account.\n\nMemories are knowledge learned by the SRE Agent, including service runbooks, service profiles,\nincident playbooks, and incident summaries. Filter by service ID, incident ID, or memory type to retrieve\nrelevant memories.\n\nScoped OAuth requires: `incident.read`\n',
      operationId: 'listSreMemories',
    },
  })
  .put('/sre_agent/memories/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SreAgentModel.updateSreMemoryParams,
    headers: SreAgentModel.updateSreMemoryHeaders,
    body: SreAgentModel.updateSreMemoryBody,
    response: {
      200: SreAgentModel.updateSreMemoryResponse200,
      400: SreAgentModel.updateSreMemoryResponse400,
      401: SreAgentModel.updateSreMemoryResponse401,
      403: SreAgentModel.updateSreMemoryResponse403,
      404: SreAgentModel.updateSreMemoryResponse404,
      429: SreAgentModel.updateSreMemoryResponse429,
    },
    detail: {
      tags: ['SRE Agent'],
      summary: 'Update an SRE Agent memory',
      description:
        'Update an existing SRE Agent memory. Changes to the runbook may not update in a currently ongoing conversation, but will be available to new conversations. To modify the runbook for an in progress conversation update the runbook via the agent instead.\n\nScoped OAuth requires: `sre_agent.write`\n',
      operationId: 'updateSreMemory',
    },
  })
  .delete('/sre_agent/memories/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SreAgentModel.deleteSreMemoryParams,
    headers: SreAgentModel.deleteSreMemoryHeaders,
    response: {
      204: t.Void(),
      401: SreAgentModel.deleteSreMemoryResponse401,
      403: SreAgentModel.deleteSreMemoryResponse403,
      404: SreAgentModel.deleteSreMemoryResponse404,
      429: SreAgentModel.deleteSreMemoryResponse429,
    },
    detail: {
      tags: ['SRE Agent'],
      summary: 'Delete an SRE Agent memory',
      description:
        'Permanently delete an SRE Agent memory. Deleting a runbook may not delete it immediately from a currently running conversation, but will remove it from all future conversations. To modify an in progress conversation ask the agent to delete the runbook instead.\n\nScoped OAuth requires: `sre_agent.write`\n',
      operationId: 'deleteSreMemory',
    },
  })
