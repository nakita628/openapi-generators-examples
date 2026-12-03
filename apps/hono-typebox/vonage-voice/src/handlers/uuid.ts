import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  DTMFRequestSchema,
  StartStreamRequestSchema,
  StartTalkRequestSchema,
  UpdateCallRequestEarmuffSchema,
  UpdateCallRequestHangupSchema,
  UpdateCallRequestMuteSchema,
  UpdateCallRequestTransferAnswerUrlSchema,
  UpdateCallRequestTransferNccoSchema,
  UpdateCallRequestUnearmuffSchema,
  UpdateCallRequestUnmuteSchema,
} from '../components'

export const uuidHandler = new Hono()
  .get('/:uuid', tbValidator('param', Type.Object({ uuid: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/:uuid',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    tbValidator(
      'json',
      Type.Union([
        UpdateCallRequestTransferNccoSchema,
        UpdateCallRequestTransferAnswerUrlSchema,
        UpdateCallRequestHangupSchema,
        UpdateCallRequestMuteSchema,
        UpdateCallRequestUnmuteSchema,
        UpdateCallRequestEarmuffSchema,
        UpdateCallRequestUnearmuffSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:uuid/dtmf',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    tbValidator('json', DTMFRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:uuid/stream',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    tbValidator('json', StartStreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/:uuid/stream', tbValidator('param', Type.Object({ uuid: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/:uuid/talk',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    tbValidator('json', StartTalkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/:uuid/talk', tbValidator('param', Type.Object({ uuid: Type.String() })), (c) => { throw new Error('Not implemented') })
