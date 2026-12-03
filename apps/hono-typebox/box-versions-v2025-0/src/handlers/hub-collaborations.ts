import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  HubCollaborationCreateRequestSchema,
  HubCollaborationUpdateRequestSchema,
} from '../components'

export const hubCollaborationsHandler = new Hono()
  .get(
    '/hub_collaborations',
    tbValidator(
      'query',
      Type.Object({
        hub_id: Type.String(),
        marker: Type.Optional(Type.String()),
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
      }),
    ),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub_collaborations',
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    tbValidator('json', HubCollaborationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hub_collaborations/:hub_collaboration_id',
    tbValidator('param', Type.Object({ hub_collaboration_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hub_collaborations/:hub_collaboration_id',
    tbValidator('param', Type.Object({ hub_collaboration_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    tbValidator('json', HubCollaborationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hub_collaborations/:hub_collaboration_id',
    tbValidator('param', Type.Object({ hub_collaboration_id: Type.String() })),
    tbValidator('header', Type.Object({ 'box-version': Type.Literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
