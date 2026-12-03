import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { LabelTemplateInfoResponse, LabelTemplateListResponse, ErrorResponse } from '../components'

export const labelHandler = new Hono()
  .get(
    '/label/templates',
    describeRoute({
      operationId: 'listLabelTemplates',
      responses: { '200': LabelTemplateListResponse },
      summary: 'Returns a list of all label templates',
      tags: ['miscellaneous'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/label/templates/:name',
    describeRoute({
      operationId: 'getLabelTemplateInfo',
      responses: { '200': LabelTemplateInfoResponse, default: ErrorResponse },
      summary: 'Returns all labels in a template',
      tags: ['miscellaneous'],
    }),
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
