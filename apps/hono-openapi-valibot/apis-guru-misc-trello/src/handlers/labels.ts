import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { LabelsSchema, LabelsColorSchema, LabelsNameSchema } from '../components'

export const labelsHandler = new Hono()
  .post(
    '/labels',
    describeRoute({
      operationId: 'addLabels',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addLabels()',
      tags: ['label'],
    }),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', LabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/:idLabel',
    describeRoute({
      operationId: 'getLabelsByIdLabel',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getLabelsByIdLabel()',
      tags: ['label'],
    }),
    validator('param', v.object({ idLabel: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:idLabel',
    describeRoute({
      operationId: 'updateLabelsByIdLabel',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateLabelsByIdLabel()',
      tags: ['label'],
    }),
    validator('param', v.object({ idLabel: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', LabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/:idLabel',
    describeRoute({
      operationId: 'deleteLabelsByIdLabel',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteLabelsByIdLabel()',
      tags: ['label'],
    }),
    validator('param', v.object({ idLabel: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/:idLabel/board',
    describeRoute({
      operationId: 'getLabelsBoardByIdLabel',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getLabelsBoardByIdLabel()',
      tags: ['label'],
    }),
    validator('param', v.object({ idLabel: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/:idLabel/board/:field',
    describeRoute({
      operationId: 'getLabelsBoardByIdLabelByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getLabelsBoardByIdLabelByField()',
      tags: ['label'],
    }),
    validator('param', v.object({ idLabel: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:idLabel/color',
    describeRoute({
      operationId: 'updateLabelsColorByIdLabel',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateLabelsColorByIdLabel()',
      tags: ['label'],
    }),
    validator('param', v.object({ idLabel: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', LabelsColorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:idLabel/name',
    describeRoute({
      operationId: 'updateLabelsNameByIdLabel',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateLabelsNameByIdLabel()',
      tags: ['label'],
    }),
    validator('param', v.object({ idLabel: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', LabelsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
