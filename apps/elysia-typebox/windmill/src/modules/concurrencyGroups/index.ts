import { Elysia } from 'elysia'
import { ConcurrencyGroupSchema } from '../../components/schemas'
import { ConcurrencyGroupsModel } from './model'

export const concurrencyGroups = new Elysia()
  .model({ ConcurrencyGroup: ConcurrencyGroupSchema })
  .get('/concurrency_groups/list', () => { throw new Error('Not implemented') }, {
    response: { 200: ConcurrencyGroupsModel.listConcurrencyGroupsResponse200 },
    detail: {
      tags: ['concurrencyGroups'],
      summary: 'List all concurrency groups',
      operationId: 'listConcurrencyGroups',
    },
  })
  .delete('/concurrency_groups/prune/:concurrency_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConcurrencyGroupsModel.deleteConcurrencyGroupParams,
    response: { 200: ConcurrencyGroupsModel.deleteConcurrencyGroupResponse200 },
    detail: {
      tags: ['concurrencyGroups'],
      summary: 'Delete concurrency group',
      operationId: 'deleteConcurrencyGroup',
    },
  })
  .get('/concurrency_groups/:id/key', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConcurrencyGroupsModel.getConcurrencyKeyParams,
    response: { 200: ConcurrencyGroupsModel.getConcurrencyKeyResponse200 },
    detail: {
      tags: ['concurrencyGroups'],
      summary: 'Get the concurrency key for a job that has concurrency limits enabled',
      description:
        "Requires read access to the job, the same as reading the run itself. Returns 403 for a workspace member who cannot see the run, and 404 when the caller is not a member of the job's workspace.",
      operationId: 'getConcurrencyKey',
    },
  })
  .get('/concurrency_groups/:id/key_status', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConcurrencyGroupsModel.getConcurrencyKeyStatusParams,
    response: { 200: ConcurrencyGroupsModel.getConcurrencyKeyStatusResponse200 },
    detail: {
      tags: ['concurrencyGroups'],
      summary: "Get a job's concurrency key and whether its limit held it back",
      description:
        'Requires read access to the job, the same as reading the run itself. Returns null when the job has no concurrency key.',
      operationId: 'getConcurrencyKeyStatus',
    },
  })
