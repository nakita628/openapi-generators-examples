import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AutomateWorkflowStartRequestSchema } from '../components'

export const automateWorkflowsHandler = new Hono()
  .get(
    '/automate_workflows',
    tbValidator(
      'query',
      Type.Object({
        folder_id: Type.String(),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        marker: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automate_workflows/:workflow_id/start',
    tbValidator('param', Type.Object({ workflow_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
    tbValidator('json', AutomateWorkflowStartRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
